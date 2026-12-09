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
  RENEWAL_BALANCE,
  RENEWAL_SLUG,
  RENEWAL_YEARS_LEFT,
  TREND_SLUG,
  completeWeeks,
  fixedVariablePost,
  quarterMovesToPass,
  renewalRatesPost,
  renewalTermRows,
  reportedCell,
  reportedWeeks,
  trendPost,
} from "./dataLedPosts.ts";
import { communityRates } from "./communityRates.ts";
import { formatCad } from "./dataFormat.ts";
import { calculateMonthlyPayment } from "./mortgageMath.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));

function pct(value: number | null): string {
  return `${(value as number).toFixed(2)}%`;
}

describe("data-led posts", () => {
  const rows = completeWeeks(loadWeeklyHistory().rows);
  const first = rows[0];
  const last = rows[rows.length - 1];

  it("are in the blog with literal slugs, an Updated date, and indexable", () => {
    for (const slug of [TREND_SLUG, FIXED_VARIABLE_SLUG, RENEWAL_SLUG]) {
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
    assert.match(source, /slug: "mortgage-renewal-rates-december-2026"/);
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
    for (const post of [trendPost(), fixedVariablePost(), renewalRatesPost()]) {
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

  describe("renewal rates post", () => {
    const rates = JSON.parse(readFileSync(join(root, "data/rates.json"), "utf8")) as {
      lender_slug: string;
      term_months: number;
      rate_type: string;
      rate: number;
      mortgage_type?: string | null;
      posted_rate?: number | null;
      scraped_at: string;
    }[];
    const dataDate = rates.map((row) => row.scraped_at.slice(0, 10)).sort().at(-1) as string;
    const post = renewalRatesPost();
    const terms = renewalTermRows();

    it("dates the Updated line from the rate file", () => {
      assert.equal(post.updatedDate, dataDate > post.date ? dataDate : post.date);
      assert.equal(post.date, "2026-12-08");
    });

    it("quotes the lowest advertised rate per term and group straight from data/rates.json", () => {
      for (const term of terms) {
        const rows = rates.filter(
          (row) => row.term_months === term.termMonths && row.rate_type === term.rateType && row.rate > 0,
        );
        const uninsured = rows.filter((row) => row.mortgage_type === "uninsured").map((row) => row.rate);
        assert.equal(term.lowestUninsured, uninsured.length ? Math.min(...uninsured) : null, term.label);
        if (term.lowestUninsured != null) assert.ok(post.content.includes(pct(term.lowestUninsured)), term.label);
        if (term.lowestInsured != null) assert.ok(post.content.includes(pct(term.lowestInsured)), term.label);
      }
    });

    it("computes the Big Five posted median for 5-year fixed the same way as the rate history", () => {
      const five = terms.find((term) => term.termMonths === 60 && term.rateType === "fixed");
      const history = loadWeeklyHistory().rows;
      const latest = history[history.length - 1];
      assert.ok(five?.bigFivePosted != null);
      assert.equal(five.bigFivePosted, latest.big_five_median_5y_fixed_posted);
      assert.ok(post.content.includes(pct(five.bigFivePosted)));
    });

    it("prints the payment arithmetic from the quoted rates", () => {
      const five = terms.find((term) => term.termMonths === 60 && term.rateType === "fixed");
      const posted = calculateMonthlyPayment(RENEWAL_BALANCE, five?.bigFivePosted as number, RENEWAL_YEARS_LEFT);
      const lowest = calculateMonthlyPayment(RENEWAL_BALANCE, five?.lowestUninsured as number, RENEWAL_YEARS_LEFT);
      assert.ok(post.content.includes(formatCad(posted)));
      assert.ok(post.content.includes(formatCad(lowest)));
      assert.ok(post.content.includes(formatCad(posted - lowest)));
      assert.match(post.content, /not a forecast/);
    });

    it("shows borrower medians only at N of at least 10 and matches community-rates.json", () => {
      for (const term of terms) {
        for (const group of ["insured", "uninsured", "all"] as const) {
          const cell = reportedCell(term.termMonths, term.rateType, group);
          const source = communityRates.distributions.find(
            (item) => item.termMonths === term.termMonths && item.rateType === term.rateType && item.insured === group,
          );
          if (cell.median != null) {
            assert.ok(cell.n >= 10);
            assert.equal(cell.median, source?.median);
            assert.ok(post.content.includes(`${pct(cell.median)} (N = ${cell.n})`), `${term.label} ${group}`);
          } else {
            assert.ok((source?.n ?? 0) < 10);
          }
        }
      }
      assert.match(post.content, /self-reported by Canadian borrowers online/);
      assert.doesNotMatch(post.content, /\bRFD\b|redflagdeals|reddit/i);
      assert.doesNotMatch(post.title, /\bvs\.?\b|\bversus\b/i);
    });

    it("links the history, trends, a rate table, and a renewal tool", () => {
      for (const href of ["/mortgage-rate-history/", "/trends/", "/rates/5-year-fixed/", "/tools/renewal-offer-checker/", "/tools/mortgage-renewal-calculator/"]) {
        assert.ok(post.content.includes(`href="${href}"`), href);
      }
    });
  });
});
