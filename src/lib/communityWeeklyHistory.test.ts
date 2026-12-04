import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  PUBLIC_MIN_N,
  completeWeeks,
  loadCommunityWeekly,
  mergeWeeks,
  publishedMedian,
} from "./communityWeeklyHistory.mjs";
import { attachCommunity, loadWeeklyHistory } from "./weeklyRateHistory.mjs";

const root = fileURLToPath(new URL("../..", import.meta.url));

describe("borrower-reported weekly medians", () => {
  it("keeps only complete weeks and lets a later file replace a week", () => {
    const payload = {
      asOf: "2026-11-30",
      weekly: {
        weeks: [
          { weekStarting: "2026-11-23", fixed: { n: 12, median: 4.445 }, variable: { n: 42, median: 3.8 } },
          { weekStarting: "2026-11-30", fixed: { n: 0, median: null }, variable: { n: 1, median: 3.85 } },
        ],
      },
    };
    const weeks = completeWeeks(payload);
    assert.deepEqual(weeks.map((week) => week.week_start), ["2026-11-23"]);
    const older = { ...weeks[0], fixed_5y_n: 5, as_of: "2026-11-29" };
    assert.equal(mergeWeeks([older], weeks)[0].fixed_5y_n, 12);
    assert.equal(mergeWeeks(weeks, [older])[0].fixed_5y_n, 12);
  });

  it("blanks a median below N = 10 and keeps the count", () => {
    assert.equal(PUBLIC_MIN_N, 10);
    assert.equal(publishedMedian(9, 4.2), null);
    assert.equal(publishedMedian(10, 4.2), 4.2);
    const [row] = attachCommunity([{ week_start: "2026-08-03" }], [
      { week_start: "2026-08-03", fixed_5y_n: 3, fixed_5y_median: 4.24, variable_5y_n: 13, variable_5y_median: 3.55 },
    ]);
    assert.equal(row.reported_median_5y_fixed, null);
    assert.equal(row.reported_n_5y_fixed, 3);
    assert.equal(row.reported_median_5y_variable, 3.55);
  });

  it("stores aggregates only, with no lender, platform, or record detail", () => {
    const body = readFileSync(join(root, "data/community-weekly-medians.json"), "utf8");
    const store = JSON.parse(body);
    assert.ok(store.weeks.length >= 10);
    for (const week of store.weeks) {
      assert.deepEqual(Object.keys(week).sort(), [
        "as_of",
        "fixed_5y_median",
        "fixed_5y_n",
        "variable_5y_median",
        "variable_5y_n",
        "week_start",
      ]);
    }
    assert.doesNotMatch(body, /reddit|redditmortgages|forum|thread|http/i);
    const view = readFileSync(join(root, "src/views/data/RateHistoryPage.tsx"), "utf8");
    assert.doesNotMatch(view, /reddit/i);
  });

  it("puts the reported columns in the CSV and an Updated date and citation on the page", () => {
    const loaded = loadCommunityWeekly();
    assert.ok(loaded.weeks.length >= 10);
    const csv = loadWeeklyHistory().csv;
    const header = csv.split("\n")[0];
    assert.ok(header.endsWith(",source_note,reported_median_5y_fixed,reported_n_5y_fixed,reported_median_5y_variable,reported_n_5y_variable"));
    const view = readFileSync(join(root, "src/views/data/RateHistoryPage.tsx"), "utf8");
    assert.match(view, /Updated \{asOf\}/);
    assert.match(view, /id="cite"/);
    assert.match(view, /Cite this data/);
    const astro = readFileSync(join(root, "src/pages/mortgage-rate-history/index.astro"), "utf8");
    assert.match(astro, /measurementTechnique/);
    assert.match(astro, /citation: rateHistoryCitation/);
    const workflow = readFileSync(join(root, ".github/workflows/scrape-and-deploy.yml"), "utf8");
    assert.match(workflow, /node scripts\/update-weekly-rate-snapshots\.mjs/);
    const snapshots = readFileSync(join(root, "scripts/update-weekly-rate-snapshots.mjs"), "utf8");
    assert.match(snapshots, /upsertCommunityStore\(\)/);
  });
});
