import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { blogPosts } from "../content/blog.ts";
import { isIndexablePath } from "./sitemapFilter.mjs";
import { loadWeeklyHistory } from "./weeklyRateHistory.mjs";
import {
  FIXED_VARIABLE_SLUG,
  TREND_SLUG,
  completeWeeks,
  fixedVariablePost,
  quarterMovesToPass,
  reportedWeeks,
  trendPost,
} from "./dataLedPosts.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));

function pct(value: number | null): string {
  return `${(value as number).toFixed(2)}%`;
}

describe("data-led posts", () => {
  const rows = completeWeeks(loadWeeklyHistory().rows);
  const first = rows[0];
  const last = rows[rows.length - 1];

  it("are in the blog with literal slugs, an Updated date, and indexable", () => {
    for (const slug of [TREND_SLUG, FIXED_VARIABLE_SLUG]) {
      const post = blogPosts.find((item) => item.slug === slug);
      assert.ok(post, slug);
      assert.ok(post.updatedDate && post.updatedDate >= post.date, slug);
      assert.equal(post.author, "Andrew");
      assert.equal(isIndexablePath(`/blog/${slug}/`), true, slug);
      assert.doesNotMatch(post.title, /\bvs\.?\b|\bversus\b/i, slug);
    }
    const source = readFileSync(join(root, "src/content/blog.ts"), "utf8");
    assert.match(source, /slug: "canadian-mortgage-rate-trend-2026"/);
    assert.match(source, /slug: "fixed-or-variable-mortgage-december-2026"/);
  });

  it("quotes the first and last complete weeks from the rate history", () => {
    assert.ok(rows.length >= 4);
    const trend = trendPost();
    assert.ok(trend.content.includes(pct(first.lowest_5y_fixed_insured)));
    assert.ok(trend.content.includes(pct(last.lowest_5y_fixed_uninsured)));
    assert.ok(trend.content.includes(pct(last.big_five_median_5y_fixed_posted)));
    const fv = fixedVariablePost();
    assert.ok(fv.content.includes(pct(last.lowest_5y_variable_insured)));
    assert.ok(fv.content.includes(pct(last.lowest_5y_fixed_insured)));
  });

  it("uses the house labels, aggregates only, and no forecast language", () => {
    for (const post of [trendPost(), fixedVariablePost()]) {
      assert.match(post.content, /Insured \(&lt;20% down\)/);
      assert.match(post.content, /Uninsured \(20%\+ down\)/);
      assert.doesNotMatch(post.content, /under 20% down\)|&gt;20%|>20%/);
      assert.doesNotMatch(post.content, /reddit|forum|thread/i);
      assert.doesNotMatch(post.content, /carrothers/i);
      assert.match(post.content, /\/mortgage-rate-history\//);
      assert.match(post.content, /\/trends\//);
    }
  });

  it("publishes a reported median only when N is at least 10", () => {
    for (const week of reportedWeeks()) {
      if (week.fixed != null) assert.ok(week.fixedN >= 10);
      if (week.variable != null) assert.ok(week.variableN >= 10);
    }
  });

  it("counts quarter-point moves to pass a fixed rate", () => {
    assert.equal(quarterMovesToPass(0.79), 4);
    assert.equal(quarterMovesToPass(0.65), 3);
    assert.equal(quarterMovesToPass(0.75), 4);
    assert.equal(quarterMovesToPass(0.2), 1);
  });
});
