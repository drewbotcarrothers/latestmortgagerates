#!/usr/bin/env python3
"""Collect logged-out Reddit HTML for the off-repo community-rates pipeline.

Saves each rendered page as ``<name>.html`` plus a ``<name>.html.url`` sidecar
with the exact URL, matching ``parse_reddit_pages.py``. Writes ``manifest.json``
with ``pages_saved``, ``login_wall_hits``, and ``errors``. Exits non-zero when
no valid (non-login-wall) pages were saved.
"""

from __future__ import annotations

import argparse
import json
import os
import random
import re
import sys
import time
from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path
from typing import Iterable
from urllib.parse import urljoin, urlparse

REDDIT_ORIGIN = "https://www.reddit.com"
MEGA_THREAD_URL = (
    "https://www.reddit.com/r/MortgagesCanada/comments/1dbabnl/"
    "mortgage_rate_mega_thread/?sort=new"
)
MORTGAGES_CANADA_NEW = "https://www.reddit.com/r/MortgagesCanada/new/"
OTHER_LISTINGS = (
    ("PersonalFinanceCanada", "https://www.reddit.com/r/PersonalFinanceCanada/new/"),
    ("TorontoRealEstate", "https://www.reddit.com/r/TorontoRealEstate/new/"),
    ("vancouverhousing", "https://www.reddit.com/r/vancouverhousing/new/"),
)

MC_RATE_KEYWORDS = (
    "rate",
    "renewal",
    "fixed",
    "variable",
    "prime",
    "lender",
    "offer",
    "broker",
    "%",
)
OTHER_TOPIC_KEYWORDS = ("mortgage", "renewal", "variable", "refinance")
OTHER_RATE_TERMS = (
    "rate",
    "rates",
    "fixed",
    "variable",
    "prime",
    "lender",
    "offer",
    "broker",
    "renewal",
    "%",
)

LOGIN_WALL_MARKERS = (
    "log in to continue",
    "login to continue",
)

USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/131.0.0.0 Safari/537.36"
)

CHROME_PATHS = (
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
)

MAX_LISTING_ROUNDS = 12
NAV_TIMEOUT_MS = 45000
HYDRATE_WAIT_S = 2.5


@dataclass
class ListingPost:
    post_id: str
    title: str
    preview: str
    permalink: str
    created: datetime | None
    subreddit: str


@dataclass
class ScrapeStats:
    pages_saved: int = 0
    login_wall_hits: int = 0
    errors: int = 0
    pages: list[dict] = field(default_factory=list)
    error_details: list[str] = field(default_factory=list)


class _ShredditPostParser(HTMLParser):
    """Extract listing posts from saved or live shreddit HTML."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.posts: list[dict] = []
        self._current: dict | None = None
        self._capture_preview = False
        self._preview_chunks: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        ad = {k: (v or "") for k, v in attrs}
        if tag == "shreddit-post":
            self._flush()
            self._current = {
                "post_id": ad.get("id") or ad.get("post-id") or "",
                "title": ad.get("post-title") or "",
                "permalink": ad.get("permalink") or ad.get("content-href") or "",
                "created": ad.get("created-timestamp") or "",
                "subreddit": ad.get("subreddit-name") or "",
                "preview": "",
            }
            self._preview_chunks = []
        elif self._current is not None and tag in {"shreddit-post-text-body", "p"}:
            self._capture_preview = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "shreddit-post":
            self._flush()
        elif tag in {"shreddit-post-text-body", "p"}:
            self._capture_preview = False

    def handle_data(self, data: str) -> None:
        if self._current is not None and self._capture_preview:
            self._preview_chunks.append(data)

    def close(self) -> None:
        self._flush()
        super().close()

    def _flush(self) -> None:
        if self._current is None:
            return
        preview = " ".join(chunk.strip() for chunk in self._preview_chunks if chunk.strip())
        self._current["preview"] = preview
        if self._current["permalink"] or self._current["post_id"]:
            self.posts.append(self._current)
        self._current = None
        self._preview_chunks = []
        self._capture_preview = False


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=(
            "Fetch logged-out Reddit mortgage-rate pages with Playwright and "
            "save rendered HTML plus .url sidecars."
        )
    )
    parser.add_argument(
        "--since-days",
        default="3",
        help="How many days back to collect (default: 3)",
    )
    parser.add_argument(
        "--max-threads",
        default="25",
        help="Max rate-related threads to fetch comments for (default: 25)",
    )
    parser.add_argument(
        "--out-dir",
        default="reddit_fallback_pages",
        help="Directory for HTML pages, .url sidecars, and manifest.json",
    )
    return parser.parse_args(argv)


def parse_positive_int(value: str, name: str, default: int) -> int:
    text = (value or "").strip()
    if not text:
        return default
    try:
        parsed = int(text)
    except ValueError as exc:
        raise SystemExit(f"{name} must be an integer, got {value!r}") from exc
    if parsed < 1:
        raise SystemExit(f"{name} must be >= 1, got {parsed}")
    return parsed


def parse_created_timestamp(value: str | None) -> datetime | None:
    if not value:
        return None
    text = value.strip()
    if not text:
        return None
    if text.endswith("+0000"):
        text = text[:-5] + "+00:00"
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    try:
        parsed = datetime.fromisoformat(text)
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def cutoff_utc(since_days: int, now: datetime | None = None) -> datetime:
    current = now or datetime.now(timezone.utc)
    if current.tzinfo is None:
        current = current.replace(tzinfo=timezone.utc)
    return current.astimezone(timezone.utc) - timedelta(days=since_days)


def is_within_since(created: datetime | None, cutoff: datetime) -> bool:
    if created is None:
        return True
    return created >= cutoff


def normalize_text(value: str) -> str:
    return re.sub(r"\s+", " ", value or "").strip().lower()


def contains_any(text: str, keywords: Iterable[str]) -> bool:
    haystack = normalize_text(text)
    return any(keyword.lower() in haystack for keyword in keywords)


def matches_mortgages_canada(title: str, preview: str) -> bool:
    return contains_any(f"{title} {preview}", MC_RATE_KEYWORDS)


def matches_other_sub_thread(title: str, preview: str) -> bool:
    blob = f"{title} {preview}"
    return contains_any(blob, OTHER_TOPIC_KEYWORDS) and contains_any(blob, OTHER_RATE_TERMS)


def is_login_wall(html: str, url: str = "") -> bool:
    lowered = (html or "").lower()
    has_content = "<shreddit-post" in lowered or "<shreddit-comment" in lowered
    if has_content:
        return False
    if any(marker in lowered for marker in LOGIN_WALL_MARKERS):
        return True
    path = urlparse(url).path.lower() if url else ""
    if path.startswith("/login") or "pagetype=login" in (url or "").lower():
        return True
    if "pagetype=login" in lowered:
        return True
    return False


def absolute_reddit_url(href: str) -> str:
    if not href:
        return ""
    joined = urljoin(REDDIT_ORIGIN + "/", href)
    parsed = urlparse(joined)
    if parsed.netloc.endswith("reddit.com"):
        return joined
    return ""


def post_id_from_permalink(permalink: str) -> str:
    match = re.search(r"/comments/([a-z0-9]+)/", permalink or "", re.I)
    return match.group(1) if match else ""


def safe_name(value: str) -> str:
    cleaned = re.sub(r"[^A-Za-z0-9._-]+", "_", value).strip("._-")
    return cleaned or "page"


def listing_basename(subreddit: str) -> str:
    return safe_name(f"{subreddit.lower()}_new")


def thread_basename(subreddit: str, post_id: str) -> str:
    return safe_name(f"{subreddit.lower()}_{post_id}")


def mega_basename() -> str:
    return "mortgagescanada_mega_1dbabnl"


def extract_posts_from_html(html: str, default_subreddit: str = "") -> list[ListingPost]:
    parser = _ShredditPostParser()
    parser.feed(html or "")
    parser.close()
    posts: list[ListingPost] = []
    seen: set[str] = set()
    for raw in parser.posts:
        permalink = absolute_reddit_url(raw.get("permalink") or "")
        post_id = (raw.get("post_id") or "").replace("t3_", "") or post_id_from_permalink(permalink)
        if not post_id or post_id in seen:
            continue
        seen.add(post_id)
        posts.append(
            ListingPost(
                post_id=post_id,
                title=raw.get("title") or "",
                preview=raw.get("preview") or "",
                permalink=permalink,
                created=parse_created_timestamp(raw.get("created")),
                subreddit=raw.get("subreddit") or default_subreddit,
            )
        )
    return posts


def listing_reached_cutoff(posts: list[ListingPost], cutoff: datetime) -> bool:
    dated = [post.created for post in posts if post.created is not None]
    if not dated:
        return False
    return min(dated) < cutoff


def select_mortgages_canada_threads(
    posts: list[ListingPost], cutoff: datetime, max_threads: int
) -> list[ListingPost]:
    selected: list[ListingPost] = []
    for post in posts:
        if post.post_id == "1dbabnl":
            continue
        if not is_within_since(post.created, cutoff):
            continue
        if matches_mortgages_canada(post.title, post.preview):
            selected.append(post)
        if len(selected) >= max_threads:
            break
    return selected


def select_other_sub_threads(
    posts: list[ListingPost], cutoff: datetime, max_threads: int
) -> list[ListingPost]:
    selected: list[ListingPost] = []
    for post in posts:
        if not is_within_since(post.created, cutoff):
            continue
        if matches_other_sub_thread(post.title, post.preview):
            selected.append(post)
        if len(selected) >= max_threads:
            break
    return selected


def polite_delay() -> None:
    time.sleep(random.uniform(1.5, 2.5))


def write_page(out_dir: Path, name: str, html: str, url: str) -> None:
    html_path = out_dir / f"{name}.html"
    url_path = out_dir / f"{name}.html.url"
    html_path.write_text(html, encoding="utf-8")
    url_path.write_text(url.rstrip() + "\n", encoding="utf-8")


def write_manifest(out_dir: Path, stats: ScrapeStats, extra: dict) -> None:
    payload = {
        "pages_saved": stats.pages_saved,
        "login_wall_hits": stats.login_wall_hits,
        "errors": stats.errors,
        "pages": stats.pages,
        "error_details": stats.error_details,
        **extra,
    }
    (out_dir / "manifest.json").write_text(
        json.dumps(payload, indent=2, sort_keys=True) + "\n", encoding="utf-8"
    )


def chrome_executable_candidates() -> list[str]:
    found: list[str] = []
    for path in CHROME_PATHS:
        if os.path.isfile(path) and os.access(path, os.X_OK):
            found.append(path)
    return found


def launch_browser(playwright):
    """Launch Playwright Chromium, then system Chrome/Chromium if needed."""
    errors: list[str] = []
    try:
        browser = playwright.chromium.launch(headless=True)
        print("Launched Playwright Chromium")
        return browser
    except Exception as exc:  # noqa: BLE001 — fallback path must stay broad
        errors.append(f"playwright chromium: {exc}")

    for channel in ("chrome", "chromium"):
        try:
            browser = playwright.chromium.launch(headless=True, channel=channel)
            print(f"Launched system browser via Playwright channel={channel}")
            return browser
        except Exception as exc:  # noqa: BLE001
            errors.append(f"channel {channel}: {exc}")

    for executable in chrome_executable_candidates():
        try:
            browser = playwright.chromium.launch(headless=True, executable_path=executable)
            print(f"Launched system browser at {executable}")
            return browser
        except Exception as exc:  # noqa: BLE001
            errors.append(f"{executable}: {exc}")

    joined = "; ".join(errors) or "no browser candidates"
    raise RuntimeError(f"Could not launch Chromium/Chrome: {joined}")


def dismiss_banners(page) -> None:
    labels = (
        "Accept all",
        "Accept All",
        "I agree",
        "Got it",
        "Allow all",
    )
    for label in labels:
        try:
            button = page.get_by_role("button", name=label)
            if button.count() > 0:
                button.first.click(timeout=1500)
                return
        except Exception:
            continue


EXTRACT_POSTS_JS = """
() => {
  const origin = 'https://www.reddit.com';
  const posts = [];
  const seen = new Set();
  for (const el of document.querySelectorAll('shreddit-post')) {
    const id = (el.getAttribute('id') || '').replace(/^t3_/, '');
    const permalink = el.getAttribute('permalink') || el.getAttribute('content-href') || '';
    const href = permalink.startsWith('http') ? permalink : (origin + permalink);
    const key = id || href;
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const previewEl = el.querySelector('[slot="text-body"], shreddit-post-text-body, .feed-card-text-preview');
    posts.push({
      post_id: id,
      title: el.getAttribute('post-title') || '',
      preview: previewEl ? (previewEl.innerText || '') : '',
      permalink: href,
      created: el.getAttribute('created-timestamp') || '',
      subreddit: el.getAttribute('subreddit-name') || '',
    });
  }
  return posts;
}
"""


def posts_from_page(page, default_subreddit: str) -> list[ListingPost]:
    raw_posts = page.evaluate(EXTRACT_POSTS_JS)
    posts: list[ListingPost] = []
    for raw in raw_posts or []:
        permalink = absolute_reddit_url(raw.get("permalink") or "")
        post_id = (raw.get("post_id") or "") or post_id_from_permalink(permalink)
        if not post_id:
            continue
        posts.append(
            ListingPost(
                post_id=post_id,
                title=raw.get("title") or "",
                preview=raw.get("preview") or "",
                permalink=permalink,
                created=parse_created_timestamp(raw.get("created")),
                subreddit=raw.get("subreddit") or default_subreddit,
            )
        )
    if posts:
        return posts
    return extract_posts_from_html(page.content(), default_subreddit)


def click_community_more_posts(page) -> bool:
    selectors = (
        "#community-more-posts",
        "[id*='community-more-posts']",
        "faceplate-partial[src*='community-more-posts']",
        "a[href*='community-more-posts']",
        "button[aria-label*='more posts' i]",
        "faceplate-tracker[noun='community_more_posts']",
    )
    for selector in selectors:
        locator = page.locator(selector)
        try:
            if locator.count() == 0:
                continue
            target = locator.first
            target.scroll_into_view_if_needed(timeout=2000)
            target.click(timeout=2000)
            return True
        except Exception:
            continue
    try:
        view_more = page.get_by_role("button", name=re.compile(r"view more|more posts", re.I))
        if view_more.count() > 0:
            view_more.first.click(timeout=2000)
            return True
    except Exception:
        pass
    return False


def paginate_listing(page, cutoff: datetime) -> list[ListingPost]:
    default_sub = ""
    path = urlparse(page.url).path
    match = re.search(r"/r/([^/]+)/", path)
    if match:
        default_sub = match.group(1)

    last_count = -1
    stagnant = 0
    posts: list[ListingPost] = []
    for _ in range(MAX_LISTING_ROUNDS):
        posts = posts_from_page(page, default_sub)
        if listing_reached_cutoff(posts, cutoff):
            break
        page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        time.sleep(1.0)
        clicked = click_community_more_posts(page)
        time.sleep(1.2 if clicked else 0.8)
        new_count = len(posts_from_page(page, default_sub))
        if new_count <= last_count:
            stagnant += 1
        else:
            stagnant = 0
        last_count = new_count
        if stagnant >= 2:
            break
    return posts_from_page(page, default_sub)


def wait_for_reddit(page) -> None:
    try:
        page.wait_for_load_state("domcontentloaded", timeout=NAV_TIMEOUT_MS)
    except Exception:
        pass
    time.sleep(HYDRATE_WAIT_S)
    dismiss_banners(page)


def navigate(page, url: str, first: bool) -> None:
    if not first:
        polite_delay()
    page.goto(url, wait_until="domcontentloaded", timeout=NAV_TIMEOUT_MS)
    wait_for_reddit(page)


def save_current_page(
    page,
    out_dir: Path,
    name: str,
    requested_url: str,
    stats: ScrapeStats,
) -> bool:
    html = page.content()
    final_url = page.url or requested_url
    wall = is_login_wall(html, final_url)
    write_page(out_dir, name, html, requested_url)
    record = {
        "name": name,
        "url": requested_url,
        "final_url": final_url,
        "login_wall": wall,
        "bytes": len(html.encode("utf-8")),
    }
    stats.pages.append(record)
    if wall:
        stats.login_wall_hits += 1
        print(f"LOGIN WALL {name} {requested_url}")
        return False
    stats.pages_saved += 1
    print(f"SAVED {name} ({record['bytes']} bytes) {requested_url}")
    return True


def fetch_and_save(
    page,
    url: str,
    out_dir: Path,
    name: str,
    stats: ScrapeStats,
    first: bool,
    listing: bool = False,
    cutoff: datetime | None = None,
) -> tuple[bool, list[ListingPost]]:
    try:
        navigate(page, url, first=first)
        posts: list[ListingPost] = []
        if listing and cutoff is not None:
            posts = paginate_listing(page, cutoff)
        elif not listing:
            for _ in range(3):
                page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
                time.sleep(0.8)
        saved = save_current_page(page, out_dir, name, url, stats)
        return saved, posts
    except Exception as exc:  # noqa: BLE001
        stats.errors += 1
        detail = f"{name} {url}: {exc}"
        stats.error_details.append(detail)
        print(f"ERROR {detail}", file=sys.stderr)
        return False, []


def run_scrape(since_days: int, max_threads: int, out_dir: Path) -> int:
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("Playwright is not installed. Run: python -m pip install playwright", file=sys.stderr)
        return 2

    out_dir.mkdir(parents=True, exist_ok=True)
    stats = ScrapeStats()
    cutoff = cutoff_utc(since_days)
    started = datetime.now(timezone.utc)
    first_nav = True

    with sync_playwright() as playwright:
        browser = launch_browser(playwright)
        context = browser.new_context(
            user_agent=USER_AGENT,
            locale="en-CA",
            viewport={"width": 1440, "height": 1100},
        )
        page = context.new_page()
        page.set_default_timeout(NAV_TIMEOUT_MS)

        _, mc_posts = fetch_and_save(
            page,
            MORTGAGES_CANADA_NEW,
            out_dir,
            listing_basename("MortgagesCanada"),
            stats,
            first=first_nav,
            listing=True,
            cutoff=cutoff,
        )
        first_nav = False

        fetch_and_save(
            page,
            MEGA_THREAD_URL,
            out_dir,
            mega_basename(),
            stats,
            first=first_nav,
        )

        mc_threads = select_mortgages_canada_threads(mc_posts, cutoff, max_threads)
        print(f"MortgagesCanada threads selected: {len(mc_threads)}")
        for post in mc_threads:
            fetch_and_save(
                page,
                post.permalink,
                out_dir,
                thread_basename("MortgagesCanada", post.post_id),
                stats,
                first=False,
            )

        for subreddit, listing_url in OTHER_LISTINGS:
            _, posts = fetch_and_save(
                page,
                listing_url,
                out_dir,
                listing_basename(subreddit),
                stats,
                first=False,
                listing=True,
                cutoff=cutoff,
            )
            threads = select_other_sub_threads(posts, cutoff, max_threads)
            print(f"{subreddit} threads selected: {len(threads)}")
            for post in threads:
                fetch_and_save(
                    page,
                    post.permalink,
                    out_dir,
                    thread_basename(subreddit, post.post_id),
                    stats,
                    first=False,
                )

        context.close()
        browser.close()

    write_manifest(
        out_dir,
        stats,
        extra={
            "since_days": since_days,
            "max_threads": max_threads,
            "cutoff_utc": cutoff.isoformat(),
            "started_utc": started.isoformat(),
            "finished_utc": datetime.now(timezone.utc).isoformat(),
        },
    )
    print(
        f"pages_saved={stats.pages_saved} "
        f"login_wall_hits={stats.login_wall_hits} "
        f"errors={stats.errors}"
    )
    if stats.pages_saved == 0:
        print("No valid Reddit pages were saved.", file=sys.stderr)
        return 1
    return 0


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    since_days = parse_positive_int(args.since_days, "--since-days", 3)
    max_threads = parse_positive_int(args.max_threads, "--max-threads", 25)
    out_dir = Path(args.out_dir)
    return run_scrape(since_days, max_threads, out_dir)


if __name__ == "__main__":
    sys.exit(main())
