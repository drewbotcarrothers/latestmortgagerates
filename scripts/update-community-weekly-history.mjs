/**
 * Keep data/community-weekly-medians.json holding every complete week of
 * borrower-reported 5-year medians (aggregates only).
 *
 *   node scripts/update-community-weekly-history.mjs
 *     Upsert the complete weeks in src/data/community-rates.json.
 *     scripts/update-weekly-rate-snapshots.mjs also calls upsertCommunityStore,
 *     so the once-daily morning scrape keeps the store current before it commits.
 *
 *   node scripts/update-community-weekly-history.mjs --from-git
 *     Rebuild from every committed version of src/data/community-rates.json.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { COMMUNITY_LIVE, COMMUNITY_STORE, completeWeeks, mergeWeeks } from "../src/lib/communityWeeklyHistory.mjs";

function readStore() {
  try {
    return JSON.parse(readFileSync(COMMUNITY_STORE, "utf8"));
  } catch {
    return { weeks: [] };
  }
}

function writeStore(weeks) {
  const body = {
    description:
      "Weekly medians of 5-year fixed and 5-year variable rates self-reported by Canadian borrowers online, with the count (N) behind each. Aggregates only. One row per complete Monday-start week. A median is published on the site only when N is at least 10.",
    weeks,
  };
  writeFileSync(COMMUNITY_STORE, `${JSON.stringify(body, null, 2)}\n`);
}

export function upsertCommunityStore({ fromGit = false } = {}) {
  let incoming = [];
  if (fromGit) {
    const log = execFileSync("git", ["log", "--format=%H", "--", COMMUNITY_LIVE], { encoding: "utf8" });
    for (const sha of log.split("\n").filter(Boolean).reverse()) {
      try {
        const body = execFileSync("git", ["show", `${sha}:${COMMUNITY_LIVE}`], {
          encoding: "utf8",
          maxBuffer: 64 * 1024 * 1024,
        });
        incoming = mergeWeeks(incoming, completeWeeks(JSON.parse(body)));
      } catch {
        // A version that does not parse is skipped.
      }
    }
  }
  incoming = mergeWeeks(incoming, completeWeeks(JSON.parse(readFileSync(COMMUNITY_LIVE, "utf8"))));
  const weeks = mergeWeeks(readStore().weeks ?? [], incoming);
  writeStore(weeks);
  return weeks;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const weeks = upsertCommunityStore({ fromGit: process.argv.includes("--from-git") });
  console.log(
    `community weekly medians: ${weeks.length} weeks, ${weeks[0]?.week_start ?? "none"} to ${weeks[weeks.length - 1]?.week_start ?? "none"}`,
  );
}
