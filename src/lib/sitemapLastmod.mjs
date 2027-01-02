import { readFileSync } from "node:fs";
import { join } from "node:path";

const DAILY_RATE_PREFIXES = [
  "/rates/",
  "/lenders/",
  "/compare/",
];

const DAILY_RATE_PATHS = new Set([
  "/",
  "/trends/",
  "/rate-changes/",
  "/rate-data/",
  "/mortgage-rate-history/",
  "/prime-rate/",
  "/mortgage-break-costs/",
  "/mortgage-rate-forecast-2027/",
  "/press/",
  "/income-needed-to-buy-a-home-canada/",
  "/mortgage-market-drivers/",
  "/mortgage-renewal-wave-tracker/",
]);

const COMMUNITY_DATA_PATHS = new Set([
  "/real-mortgage-rates/",
  "/reports/discount-by-bank/",
  "/methodology/",
]);

function readJson(root, relPath) {
  return JSON.parse(readFileSync(join(root, relPath), "utf8"));
}

function parseBlogDates(root, communityAsOf) {
  const source = readFileSync(join(root, "src/content/blog.ts"), "utf8");
  const matches = [...source.matchAll(/slug:\s*"([^"]+)"/g)];
  const dates = new Map();
  for (let i = 0; i < matches.length; i++) {
    const slug = matches[i][1];
    const start = matches[i].index;
    const end = i + 1 < matches.length ? matches[i + 1].index : source.length;
    const chunk = source.slice(start, end);
    const updated = chunk.match(/updatedDate:\s*"(\d{4}-\d{2}-\d{2})"/);
    const published = chunk.match(/date:\s*"(\d{4}-\d{2}-\d{2})"/);
    const iso = updated?.[1] ?? published?.[1] ?? null;
    if (iso) dates.set(slug, `${iso}T00:00:00.000Z`);
  }
  if (communityAsOf) {
    const communityIso = `${communityAsOf}T00:00:00.000Z`;
    for (const slug of [
      "below-the-line-mortgage-rate-report-december-2026",
      "below-the-line-mortgage-rate-report-november-2026",
      "below-the-line-mortgage-rate-report-october-2026",
    ]) {
      dates.set(slug, communityIso);
    }
    dates.set("2026-canadian-mortgage-rates-year-in-review", "2026-12-28T00:00:00.000Z");
  }
  return dates;
}

const STATIC_PAGE_LASTMOD = new Map([
  ["/housing-market-forecast-2027/", "2027-01-01T00:00:00.000Z"],
]);

/**
 * Resolve a truthful sitemap `lastmod` ISO string for `pathname`, or `undefined`
 * when a static/evergreen page does not have a live data timestamp.
 * Avoids stamping every unchanged page with `new Date()` on daily rate deploys.
 */
export function createSitemapLastmodResolver(root = process.cwd()) {
  const metadata = readJson(root, "data/metadata.json");
  const community = readJson(root, "src/data/community-rates.json");
  const rateLastMod = metadata?.last_updated || undefined;
  const communityAsOf = community?.asOf || undefined;
  const communityLastMod = communityAsOf ? `${communityAsOf}T00:00:00.000Z` : undefined;
  const blogDates = parseBlogDates(root, communityAsOf);

  return function resolveLastmod(pathname) {
    const path = pathname.endsWith("/") || /\.[a-z0-9]+$/i.test(pathname)
      ? pathname
      : `${pathname}/`;

    if (DAILY_RATE_PATHS.has(path) || DAILY_RATE_PREFIXES.some((prefix) => path.startsWith(prefix))) {
      return rateLastMod;
    }
    if (COMMUNITY_DATA_PATHS.has(path)) {
      return communityLastMod;
    }
    if (path.startsWith("/blog/") && path !== "/blog/") {
      const slug = path.split("/").filter(Boolean)[1];
      return blogDates.get(slug);
    }
    if (path === "/blog/") {
      const newest = [...blogDates.values()].sort().pop();
      return newest ?? rateLastMod;
    }
    if (STATIC_PAGE_LASTMOD.has(path)) {
      return STATIC_PAGE_LASTMOD.get(path);
    }
    return undefined;
  };
}
