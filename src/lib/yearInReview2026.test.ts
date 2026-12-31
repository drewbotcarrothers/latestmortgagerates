import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { blogPosts } from "../content/blog.ts";
import { DATA_LINKS } from "./dataLinks.ts";
import { articleJsonLd, blogDateModified } from "./articleSchema.ts";
import { isIndexablePath } from "./sitemapFilter.mjs";
import {
  ATTRIBUTION,
  BIGGEST_CUTS,
  BOC_2026_DECISIONS,
  BORROWER_FROM,
  BORROWER_TO,
  POSTED_FROM,
  POSTED_TO,
  PUBLIC_CELL_MIN_N,
  YEAR_IN_REVIEW_SLUG,
  fullPeriodCell,
  monthlyCell,
  monthlySpreads,
  yearInReview2026Report,
  yearInReviewDatasetJsonLd,
  yearInReviewStats,
} from "./yearInReview2026.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const forbidden = /reddit|redflagdeals|red flag deals|\brfd\b|carrothers/i;

function read(path: string): string {
  return readFileSync(join(root, path), "utf8");
}

describe("2026 Canadian mortgage rates year in review", () => {
  const post = yearInReview2026Report();
  const stats = yearInReviewStats();

  it("publishes Andrew's year-in-review with ten sourced stats and coverage dates", () => {
    assert.equal(post.slug, YEAR_IN_REVIEW_SLUG);
    assert.equal(post.author, "Andrew");
    assert.equal(post.date, "2026-12-28");
    assert.equal(post.updatedDate, "2026-12-28");
    assert.equal(stats.length, 10);
    assert.match(post.content, /Ten quotable stats/);
    assert.match(post.content, /March 1, 2026/);
    assert.match(post.content, /December 28/);
    assert.match(post.content, /August–December 2026/);
    assert.match(post.content, /August 4/);
    assert.match(post.content, new RegExp(ATTRIBUTION));
    assert.match(post.content, /Uninsured \(20%\+ down\)/);
    assert.match(post.content, /Insured \(under 20% down\)/);
    assert.equal(post.content.includes(">20%"), false);
    assert.match(post.content, /\/data\/mortgage-rate-history\.csv/);
    assert.match(post.content, /Methodology/);
    for (const stat of stats) {
      assert.match(post.content, new RegExp(stat.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    }
    const live = blogPosts.find((item) => item.slug === YEAR_IN_REVIEW_SLUG);
    assert.ok(live);
    assert.equal(live.author, "Andrew");
  });

  it("keeps every borrower-reported figure at N of at least 10 and prints N", () => {
    const borrower = JSON.parse(read("src/data/borrower-reported-2026-aggregates.json")) as {
      coverage: { first_record: string; last_record: string };
      monthly: { n: number }[];
      full_period: { n: number }[];
    };
    assert.equal(borrower.coverage.first_record, BORROWER_FROM);
    assert.equal(borrower.coverage.last_record, BORROWER_TO);
    for (const cell of borrower.monthly) assert.ok(cell.n >= PUBLIC_CELL_MIN_N);
    for (const cell of borrower.full_period) assert.ok(cell.n >= PUBLIC_CELL_MIN_N);
    const august = monthlyCell("2026-08", 60, "fixed");
    const december = monthlyCell("2026-12", 60, "variable");
    assert.equal(august.n, 27);
    assert.equal(december.n, 184);
    assert.match(post.content, /N = 27/);
    assert.match(post.content, /N = 184/);
    assert.match(post.content, /N = 80/);
    assert.match(post.content, /N = 321/);
    assert.match(post.content, /N = 836/);
    assert.equal(fullPeriodCell(60, "fixed").n, 321);
  });

  it("takes the biggest durable cuts from the rate-change tracker", () => {
    const history = JSON.parse(read("data/rate-changes.json")) as {
      changes: Array<{
        date: string;
        lender_name: string;
        term_months: number;
        rate_type: string;
        mortgage_type: string;
        field: string;
        previous: number;
        rate: number;
        direction: string;
      }>;
    };
    for (const cut of BIGGEST_CUTS) {
      const match = history.changes.find(
        (change) =>
          change.date === cut.date &&
          change.lender_name === cut.lender &&
          change.field === "rate" &&
          change.direction === "cut" &&
          change.previous === cut.previous &&
          change.rate === cut.rate,
      );
      assert.ok(match, `${cut.lender} ${cut.date}`);
      assert.equal(Number((cut.previous - cut.rate).toFixed(2)), cut.cut);
    }
    const advertised = history.changes.filter((change) => change.field === "rate");
    assert.ok(advertised.length >= 1530, `expected >= 1530 advertised rate changes, got ${advertised.length}`);
    assert.match(post.content, /1,530 advertised-rate changes/);
  });

  it("records the eight Bank of Canada 2026 decisions and both hikes", () => {
    assert.equal(BOC_2026_DECISIONS.length, 8);
    assert.deepEqual(
      BOC_2026_DECISIONS.map((row) => [row.date, row.action, row.policy]),
      [
        ["2026-01-28", "hold", 2.25],
        ["2026-03-18", "hold", 2.25],
        ["2026-04-29", "hold", 2.25],
        ["2026-06-10", "hold", 2.25],
        ["2026-07-15", "hold", 2.25],
        ["2026-09-02", "hold", 2.25],
        ["2026-10-28", "hike", 2.5],
        ["2026-12-09", "hike", 2.75],
      ],
    );
    const policy = JSON.parse(read("data/boc-policy-rate-history.json")) as {
      changes: { date: string; rate: number }[];
    };
    assert.ok(policy.changes.some((row) => row.date === "2026-10-29" && row.rate === 2.5));
    assert.ok(policy.changes.some((row) => row.date === "2026-12-10" && row.rate === 2.75));
    assert.match(post.content, /2\.75%/);
    assert.match(post.content, /4\.95%/);
  });

  it("renders three static SVG charts with titles and alt text", () => {
    const svgCount = post.content.match(/<svg /g) ?? [];
    assert.equal(svgCount.length, 3);
    assert.match(post.content, /role="img"/);
    assert.match(post.content, /aria-label="/);
    assert.match(post.content, /<title>/);
    assert.match(post.content, /Big-5 advertised 5-year fixed median versus lowest posted/);
    assert.match(post.content, /Borrower-reported median versus Big-5 advertised median/);
    assert.match(post.content, /Bank of Canada policy rate and big-bank prime/);
    const spreads = monthlySpreads();
    assert.equal(spreads.length, 5);
    assert.equal(spreads[0].fixedBig5, null);
    assert.equal(spreads[4].fixedBig5, 5.24);
    assert.equal(spreads[4].fixedN, 80);
  });

  it("emits Dataset and BlogPosting schema and stays free of forbidden source names", () => {
    const live = blogPosts.find((item) => item.slug === YEAR_IN_REVIEW_SLUG)!;
    const article = articleJsonLd({
      type: "BlogPosting",
      headline: live.title,
      description: live.excerpt,
      datePublished: live.date,
      dateModified: blogDateModified(live),
      url: `https://latestmortgagerates.ca/blog/${live.slug}/`,
    });
    assert.equal(article["@type"], "BlogPosting");
    assert.equal(article.author.name, "Andrew");
    assert.equal(article.dateModified, "2026-12-28");

    const dataset = yearInReviewDatasetJsonLd();
    assert.equal(dataset["@type"], "Dataset");
    assert.equal(dataset.dateModified, "2026-12-28");
    assert.equal(dataset.temporalCoverage, `${POSTED_FROM}/${POSTED_TO}`);
    assert.equal(dataset.spatialCoverage.name, "Canada");
    assert.equal(dataset.license, "https://latestmortgagerates.ca/terms/");
    assert.equal(dataset.distribution.contentUrl, "https://latestmortgagerates.ca/data/mortgage-rate-history.csv");
    assert.match(dataset.measurementTechnique, /self-reported by Canadian borrowers online/);

    const blob = `${post.title} ${post.excerpt} ${post.content} ${JSON.stringify(dataset)} ${read("src/data/year-in-review-2026.json")} ${read("src/data/borrower-reported-2026-aggregates.json")}`;
    assert.equal(forbidden.test(blob), false);
    assert.equal(/\br\/[A-Za-z]/.test(blob), false);
    assert.equal(isIndexablePath(`/blog/${YEAR_IN_REVIEW_SLUG}/`), true);
  });

  it("links the report from the rate-data hub and keeps the blog index sourced from blogPosts", () => {
    const href = `/blog/${YEAR_IN_REVIEW_SLUG}/`;
    assert.ok(DATA_LINKS.some((link) => link.href === href));
    assert.match(read("src/views/data/RateDataPage.tsx"), /DATA_LINKS/);
    assert.match(read("src/views/blog/BlogIndex.tsx"), /blogPosts/);
    assert.match(read("src/views/blog/BlogPost.tsx"), /yearInReviewDatasetJsonLd/);
    assert.match(read("src/lib/llmsTxt.ts"), new RegExp(YEAR_IN_REVIEW_SLUG));
  });
});
