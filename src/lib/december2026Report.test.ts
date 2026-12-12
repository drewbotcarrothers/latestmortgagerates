import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { blogPosts } from "../content/blog.ts";
import { DATA_LINKS } from "./dataLinks.ts";
import { articleJsonLd, blogDateModified } from "./articleSchema.ts";
import { monthlyReportDatasetJsonLd } from "./datasetSchema.ts";
import { communityRates, roundToNickel } from "./communityRates.ts";
import { isIndexablePath } from "./sitemapFilter.mjs";
import { latestWeeklySlug } from "./noindexPolicy.mjs";
import {
  DECEMBER_2026_SLUG,
  DECEMBER_DATA_AS_OF,
  DECEMBER_TEMPORAL_COVERAGE,
  NOVEMBER_2026_RATE_CHANGES,
  OCTOBER_EDITION_HEADLINES,
  datasetFieldsForDecemberReport,
  december2026Report,
  decemberBankGaps,
  decemberBanksWithoutPosted,
  decemberCells,
} from "./december2026Report.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const forbidden = /reddit|redflagdeals|red flag deals|\brfd\b|carrothers/i;

function read(path: string): string {
  return readFileSync(join(root, path), "utf8");
}

describe("December 2026 below-the-line report", () => {
  const post = december2026Report();

  it("publishes the November snapshot under the December slug", () => {
    assert.equal(post.slug, DECEMBER_2026_SLUG);
    assert.equal(post.author, "Andrew");
    assert.equal(post.date, "2026-12-03");
    assert.equal(post.updatedDate, "2026-11-30");
    assert.equal(post.excerpt.split(/(?<=%)\.\s+/).length, 2);
    assert.match(post.excerpt, /median 5-year fixed rate self-reported by Canadian borrowers online was 4\.50% \(N = 59\)/);
    assert.match(post.excerpt, /0\.65 percentage points below the Big-5 posted median of 5\.15%/);
    assert.match(post.excerpt, /0\.15 pts above the lowest posted rate of 4\.35%/);
    assert.match(post.excerpt, /median 5-year variable rate was 3\.85% \(N = 199\)/);
    assert.match(post.excerpt, /prime minus 0\.85 \(N = 199\)/);
    assert.match(post.excerpt, /median 3-year fixed rate was 4\.50% \(N = 96\)/);
    assert.match(post.excerpt, /0\.60 percentage points below the Big-5 posted median of 5\.10% \(N = 96\)/);
    assert.match(post.content, /self-reported by Canadian borrowers online/);
    assert.match(post.content, /Self-reported, unverified, and not a mortgage offer/);
    assert.match(post.content, /Uninsured \(20%\+ down\)/);
    assert.match(post.content, /Insured \(under 20% down\)/);
    assert.equal(post.content.includes(">20%"), false);
    assert.match(post.content, /<!--DECEMBER_2026_REPORT_CHARTS-->/);
    assert.match(post.content, /\/rate-changes\//);
    assert.match(post.content, /below-the-line-mortgage-rate-report-november-2026/);
    assert.match(post.content, /4\.35% \(N = 96\)/);
    assert.match(post.content, /3\.60% \(N = 212\)/);
    assert.match(post.content, /4\.35% \(N = 155\)/);
    assert.match(post.content, /prime minus 0\.90 \(N = 212\)/);
    assert.match(post.content, /November 5, 6, or 7/);
    assert.equal(forbidden.test(`${post.title} ${post.excerpt} ${post.content}`), false);
    for (const cell of decemberCells()) {
      assert.ok(cell.n >= 10, `${cell.termMonths} ${cell.rateType} ${cell.insured}`);
    }
  });

  it("reads borrower medians from the November 1–30 file and keeps N on every cell", () => {
    const snapshotText = read("src/data/below-the-line-november-2026.json");
    const snapshot = JSON.parse(snapshotText) as {
      borrowerFrom: string;
      asOf: string;
      usableRecords: number;
      cells: { term: number; type: string; insured: string; n: number; median?: number; p25?: number; shareBelowBig5?: number | null }[];
    };
    const cells = decemberCells();
    assert.ok(cells.length >= 8);
    for (const cell of cells) {
      const source = snapshot.cells.find(
        (row) => row.term === cell.termMonths && row.type === cell.rateType && row.insured === cell.insured,
      );
      assert.ok(source, `${cell.termMonths} ${cell.rateType} ${cell.insured}`);
      assert.equal(cell.n, source.n);
      assert.equal(cell.median, source.median);
      assert.equal(cell.p25, source.p25);
      assert.match(post.content, new RegExp(`N = ${cell.n}(?!\\d)`));
      if (cell.big5PostedMedian != null && source.shareBelowBig5 != null) {
        assert.equal(cell.shareBelowBig5, source.shareBelowBig5);
      }
    }
    assert.equal(snapshot.borrowerFrom, "2026-11-01");
    assert.equal(snapshot.asOf, "2026-11-30");
    assert.equal(snapshot.usableRecords, 388);
    assert.equal(forbidden.test(snapshotText), false);
    assert.equal(snapshotText.includes(">20%"), false);
  });

  it("publishes Big-5 rows only when N is at least 10", () => {
    const snapshot = JSON.parse(read("src/data/below-the-line-november-2026.json")) as {
      big5Lenders: { slug: string; term: number; type: string; n: number; median?: number; posted?: number | null }[];
    };
    const gaps = decemberBankGaps();
    assert.ok(gaps.every((row) => row.n >= 10 && row.postedRate != null));
    assert.deepEqual(
      gaps.map((row) => [row.slug, row.termMonths, row.rateType, row.n]),
      [
        ["td", 60, "variable", 33],
        ["rbc", 60, "fixed", 13],
        ["rbc", 60, "variable", 25],
        ["rbc", 36, "fixed", 20],
        ["bmo", 60, "variable", 12],
        ["scotiabank", 36, "fixed", 11],
      ],
    );
    for (const row of gaps) {
      const product = snapshot.big5Lenders.find(
        (item) => item.slug === row.slug && item.term === row.termMonths && item.type === row.rateType,
      );
      assert.equal(row.n, product?.n);
      assert.equal(row.reportedMedian, product?.median);
      assert.equal(row.postedRate, product?.posted);
    }
    const missing = decemberBanksWithoutPosted();
    assert.deepEqual(
      missing.map((row) => [row.slug, row.termMonths, row.rateType, row.n, row.reportedMedian]),
      [["scotiabank", 60, "variable", 19, 3.85]],
    );
    assert.match(post.content, /N = 19(?!\d)/);
    assert.equal(roundToNickel(OCTOBER_EDITION_HEADLINES.fixed.median), 4.35);
  });

  it("sets Dataset dateModified to the November 30 as-of date and keeps Article schema", () => {
    const live = blogPosts.find((item) => item.slug === DECEMBER_2026_SLUG);
    assert.ok(live);
    assert.equal(blogDateModified(live), DECEMBER_DATA_AS_OF);
    const article = articleJsonLd({
      type: "BlogPosting",
      headline: live.title,
      description: live.excerpt,
      datePublished: live.date,
      dateModified: blogDateModified(live),
      url: `https://latestmortgagerates.ca/blog/${live.slug}/`,
    });
    assert.equal(article["@type"], "BlogPosting");
    assert.equal(article.datePublished, "2026-12-03");
    assert.equal(article.dateModified, "2026-11-30");
    assert.equal(article.author.name, "Andrew");

    const fields = datasetFieldsForDecemberReport(live.slug);
    const dataset = monthlyReportDatasetJsonLd({
      slug: live.slug,
      name: live.title,
      description: live.excerpt,
      ...fields,
    });
    assert.equal(dataset["@type"], "Dataset");
    assert.equal(dataset.dateModified, "2026-11-30");
    assert.equal(dataset.temporalCoverage, DECEMBER_TEMPORAL_COVERAGE);
    assert.match(dataset.measurementTechnique, /self-reported by Canadian borrowers online/);
    assert.equal(forbidden.test(JSON.stringify(dataset)), false);
    assert.equal(isIndexablePath(`/blog/${DECEMBER_2026_SLUG}/`), true);
  });

  it("summarizes November from the rate-change tracker", () => {
    const history = JSON.parse(read("data/rate-changes.json")) as {
      changes: Array<{
        date: string;
        lender_slug: string;
        term_months: number;
        rate_type: string;
        field: string;
        direction: string;
      }>;
    };
    const focus = history.changes.filter(
      (change) =>
        change.date >= "2026-11-01" &&
        change.date <= "2026-11-30" &&
        change.field === "rate" &&
        (change.term_months === 36 || change.term_months === 60) &&
        (change.rate_type === "fixed" || change.rate_type === "variable"),
    );
    const increases = focus.filter((change) => change.direction === "hike");
    const decreases = focus.filter((change) => change.direction === "cut");
    assert.equal(focus.length, NOVEMBER_2026_RATE_CHANGES.total);
    assert.equal(increases.length, NOVEMBER_2026_RATE_CHANGES.increases);
    assert.equal(decreases.length, NOVEMBER_2026_RATE_CHANGES.decreases);
    assert.equal(new Set(focus.map((change) => change.lender_slug)).size, NOVEMBER_2026_RATE_CHANGES.lenders);
    for (const row of NOVEMBER_2026_RATE_CHANGES.products) {
      const matching = focus.filter((change) => change.term_months === row.termMonths && change.rate_type === row.rateType);
      assert.equal(matching.filter((change) => change.direction === "hike").length, row.increases, row.label);
      assert.equal(matching.filter((change) => change.direction === "cut").length, row.decreases, row.label);
    }
    assert.match(post.content, new RegExp(`${NOVEMBER_2026_RATE_CHANGES.total} advertised-rate changes`));
    assert.match(post.content, /N = 80(?!\d)/);
    assert.match(post.content, />47</);
    assert.match(post.content, />33</);
  });

  it("links the report from the data hub and the latest weekly post", () => {
    const href = `/blog/${DECEMBER_2026_SLUG}/`;
    assert.ok(DATA_LINKS.some((link) => link.href === href));
    assert.ok(DATA_LINKS.some((link) => link.href === "/blog/below-the-line-mortgage-rate-report-november-2026/"));
    assert.ok(DATA_LINKS.some((link) => link.href === "/blog/below-the-line-mortgage-rate-report-october-2026/"));
    for (const path of [
      "src/views/data/DiscountByBankPage.tsx",
      "src/views/guides/GuidesIndex.tsx",
      "src/content/editorialPages.ts",
      "src/views/community/RealRatesPage.tsx",
    ]) {
      assert.match(read(path), new RegExp(DECEMBER_2026_SLUG), path);
    }
    const blogPost = read("src/views/blog/BlogPost.tsx");
    assert.match(blogPost, /DecemberReportCharts/);
    assert.match(blogPost, /DECEMBER_CHART_MARKER/);
    assert.match(blogPost, /datasetFieldsForDecemberReport/);
    assert.equal(latestWeeklySlug(), "best-5-year-fixed-rates-week-48-2026");
    const weekly = blogPosts.find((item) => item.slug === latestWeeklySlug());
    assert.ok(weekly);
    assert.match(weekly.content, new RegExp(DECEMBER_2026_SLUG));
    assert.equal(forbidden.test(weekly.content), false);
    assert.equal(weekly.content.includes(">20%"), false);
  });
});
