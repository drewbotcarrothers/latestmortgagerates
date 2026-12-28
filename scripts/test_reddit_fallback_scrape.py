#!/usr/bin/env python3
"""Offline checks for the Reddit fallback scraper (no network)."""

from __future__ import annotations

import subprocess
import sys
import unittest
from datetime import datetime, timezone
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent / "reddit_fallback_scrape.py"
sys.path.insert(0, str(SCRIPT.parent))

import reddit_fallback_scrape as scrape  # noqa: E402


LISTING_HTML = """
<html><body>
<shreddit-feed reload-url="/svc/shreddit/community-more-posts/new/?name=MortgagesCanada">
  <shreddit-post id="t3_1yv9fvn" permalink="/r/MortgagesCanada/comments/1yv9fvn/using_a_condo/"
    post-title="Using a fully paid-off condo as collateral"
    created-timestamp="2026-12-28T02:03:27.855000+0000"
    subreddit-name="MortgagesCanada">
    <shreddit-post-text-body>
      <p>Were you able to secure a competitive mortgage rate?</p>
    </shreddit-post-text-body>
  </shreddit-post>
  <shreddit-post id="t3_1yul8qv" permalink="/r/MortgagesCanada/comments/1yul8qv/renewing_in_calgary_question/"
    post-title="Renewing in Calgary question"
    created-timestamp="2026-12-26T12:00:00.000000+0000"
    subreddit-name="MortgagesCanada">
    <p>Looking for fixed 3 or 5 year</p>
  </shreddit-post>
  <shreddit-post id="t3_oldpost" permalink="/r/MortgagesCanada/comments/oldpost/older_thread/"
    post-title="Older rate thread"
    created-timestamp="2026-12-20T12:00:00.000000+0000"
    subreddit-name="MortgagesCanada">
    <p>fixed rate offer</p>
  </shreddit-post>
</shreddit-feed>
</body></html>
"""

LOGIN_WALL_HTML = """
<html><body>
  <h1>Log in to continue</h1>
  <p>Join the conversation</p>
</body></html>
"""

THREAD_HTML = """
<html><body>
  <shreddit-post id="t3_1dbabnl" post-title="Mortgage rate mega thread!"></shreddit-post>
  <shreddit-comment depth="0">4.09% 5 year</shreddit-comment>
  <a href="/login">Log In</a>
</body></html>
"""


class RedditFallbackScrapeTests(unittest.TestCase):
    def test_help_exits_zero(self) -> None:
        result = subprocess.run(
            [sys.executable, str(SCRIPT), "--help"],
            check=False,
            capture_output=True,
            text=True,
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("--since-days", result.stdout)
        self.assertIn("--max-threads", result.stdout)
        self.assertIn("--out-dir", result.stdout)

    def test_parse_created_timestamp(self) -> None:
        parsed = scrape.parse_created_timestamp("2026-12-28T02:03:27.855000+0000")
        self.assertIsNotNone(parsed)
        assert parsed is not None
        self.assertEqual(parsed.tzinfo, timezone.utc)
        self.assertEqual(parsed.day, 28)

    def test_extract_posts_and_cutoff(self) -> None:
        posts = scrape.extract_posts_from_html(LISTING_HTML, "MortgagesCanada")
        self.assertEqual([post.post_id for post in posts], ["1yv9fvn", "1yul8qv", "oldpost"])
        cutoff = scrape.cutoff_utc(3, now=datetime(2026, 12, 28, 13, 0, tzinfo=timezone.utc))
        self.assertTrue(scrape.listing_reached_cutoff(posts, cutoff))
        selected = scrape.select_mortgages_canada_threads(posts, cutoff, max_threads=25)
        self.assertEqual([post.post_id for post in selected], ["1yv9fvn", "1yul8qv"])

    def test_keyword_matching(self) -> None:
        self.assertTrue(scrape.matches_mortgages_canada("Renewing in Calgary", "fixed 3 year"))
        self.assertFalse(scrape.matches_mortgages_canada("CIBC impaired mortgages", "allowance"))
        self.assertTrue(
            scrape.matches_other_sub_thread(
                "Mortgage renewal coming up",
                "What fixed rate should I expect?",
            )
        )
        self.assertFalse(scrape.matches_other_sub_thread("Best hiking trails", "near Vancouver"))

    def test_login_wall_detection(self) -> None:
        self.assertTrue(scrape.is_login_wall(LOGIN_WALL_HTML, "https://www.reddit.com/login/"))
        self.assertFalse(
            scrape.is_login_wall(
                THREAD_HTML,
                "https://www.reddit.com/r/MortgagesCanada/comments/1dbabnl/mortgage_rate_mega_thread/?sort=new",
            )
        )

    def test_sidecar_names(self) -> None:
        self.assertEqual(scrape.listing_basename("MortgagesCanada"), "mortgagescanada_new")
        self.assertEqual(
            scrape.thread_basename("PersonalFinanceCanada", "abc123"),
            "personalfinancecanada_abc123",
        )
        self.assertEqual(scrape.mega_basename(), "mortgagescanada_mega_1dbabnl")


if __name__ == "__main__":
    unittest.main()
