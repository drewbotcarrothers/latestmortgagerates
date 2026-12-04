/**
 * Weekly borrower-reported 5-year medians, kept past the rolling window.
 *
 * src/data/community-rates.json carries about ten weeks of
 * weekly.weeks[] (aggregates only: a median and a count per week, never a
 * record or where it was posted). Older weeks drop off on each refresh, so
 * data/community-weekly-medians.json keeps every complete week.
 *
 * A week is complete when its Sunday is on or before the file's asOf date.
 * A week still in progress is left out of the store and the CSV.
 * A median is published only when N is at least PUBLIC_MIN_N.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const COMMUNITY_STORE = "data/community-weekly-medians.json";
export const COMMUNITY_LIVE = "src/data/community-rates.json";
export const PUBLIC_MIN_N = 10;
export const COMMUNITY_ATTRIBUTION = "self-reported by Canadian borrowers online";

function addDays(isoDate, days) {
  const [year, month, day] = isoDate.slice(0, 10).split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function count(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 ? n : 0;
}

function rate(value) {
  const number = typeof value === "number" ? value : Number(value);
  if (value == null || !Number.isFinite(number) || number <= 0 || number >= 25) return null;
  return Math.round(number * 10000) / 10000;
}

/** Complete weeks from one community-rates.json payload. */
export function completeWeeks(payload) {
  const asOf = typeof payload?.asOf === "string" ? payload.asOf.slice(0, 10) : null;
  const weeks = payload?.weekly?.weeks;
  if (!asOf || !Array.isArray(weeks)) return [];
  const out = [];
  for (const week of weeks) {
    const start = week?.weekStarting;
    if (typeof start !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(start)) continue;
    if (addDays(start, 6) > asOf) continue;
    out.push({
      week_start: start,
      fixed_5y_n: count(week.fixed?.n),
      fixed_5y_median: rate(week.fixed?.median),
      variable_5y_n: count(week.variable?.n),
      variable_5y_median: rate(week.variable?.median),
      as_of: asOf,
    });
  }
  return out;
}

/** Upsert weeks. A record from a later asOf replaces the stored one. */
export function mergeWeeks(stored = [], incoming = []) {
  const byWeek = new Map();
  for (const week of [...stored, ...incoming]) {
    if (!week?.week_start) continue;
    const existing = byWeek.get(week.week_start);
    if (!existing || (week.as_of ?? "") >= (existing.as_of ?? "")) byWeek.set(week.week_start, week);
  }
  return [...byWeek.values()].sort((a, b) => a.week_start.localeCompare(b.week_start));
}

/** The published value: the median when N clears the threshold, else null. */
export function publishedMedian(n, median) {
  return n >= PUBLIC_MIN_N && median != null ? median : null;
}

function readJson(relativePath, fallback) {
  try {
    return JSON.parse(readFileSync(join(process.cwd(), relativePath), "utf8"));
  } catch {
    return fallback;
  }
}

let cache;

/** Stored weeks plus the complete weeks in the current community file. */
export function loadCommunityWeekly() {
  if (cache) return cache;
  const store = readJson(COMMUNITY_STORE, { weeks: [] });
  const live = readJson(COMMUNITY_LIVE, {});
  const weeks = mergeWeeks(store.weeks ?? [], completeWeeks(live));
  cache = { weeks, asOf: typeof live?.asOf === "string" ? live.asOf.slice(0, 10) : null };
  return cache;
}
