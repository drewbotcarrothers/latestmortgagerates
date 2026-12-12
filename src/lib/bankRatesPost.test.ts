import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { blogPosts } from "../content/blog.ts";
import { isIndexablePath } from "./sitemapFilter.mjs";
import { bigFivePostedMedian } from "./weeklyRateHistory.mjs";
import { calculateMonthlyPaymentSemiAnnual } from "./mortgageMath.ts";
import {
  BANK_EXAMPLE_BALANCE,
  BANK_EXAMPLE_YEARS,
  BANK_RATES_PUBLISH_DATE,
  BANK_RATES_SLUG,
  bankRatesPost,
  bigFiveFiveYear,
  pooledBigFiveReports,
  type RateRow,
} from "./bankRatesPost.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const BIG5 = new Set(["td", "rbc", "cibc", "bmo", "scotiabank"]);
const rawRates = JSON.parse(readFileSync(join(root, "data/rates.json"), "utf8")) as RateRow[];
// Same Butler labelling the site applies (src/lib/publishedRates.ts).
const rates = rawRates.map((row) =>
  row.lender_slug === "butlermortgage" && row.mortgage_type !== "insured" && row.mortgage_type !== "uninsured"
    ? { ...row, mortgage_type: "insured" }
    : row,
);
const community = JSON.parse(readFileSync(join(root, "src/data/community-rates.json"), "utf8"));
const pct = (value: number) => `${value.toFixed(2)}%`;

function lowestFromFile(term: number, type: string, status: string, bigFive: boolean): number {
  const values = rates
    .filter((r) => BIG5.has(r.lender_slug) === bigFive && Number(r.term_months) === term && r.rate_type === type && r.mortgage_type === status && r.rate > 0)
    .map((r) => Number(r.rate));
  return Math.min(...values);
}

function medianOf(values: number[]): number {
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round(((s[m - 1] + s[m]) / 2) * 10000) / 10000;
}

describe("bank mortgage rates post", () => {
  const post = bankRatesPost();
  const dataDate = rawRates.map((r) => String(r.scraped_at).slice(0, 10)).sort().at(-1) as string;

  it("is in the blog with a literal slug, Andrew byline, Updated date from the data, and indexable", () => {
    const entry = blogPosts.find((item) => item.slug === BANK_RATES_SLUG);
    assert.ok(entry);
    assert.equal(entry.author, "Andrew");
    assert.equal(entry.category, "market");
    assert.equal(entry.updatedDate, dataDate > BANK_RATES_PUBLISH_DATE ? dataDate : BANK_RATES_PUBLISH_DATE);
    assert.equal(post.dataDate, dataDate);
    assert.equal(isIndexablePath(`/blog/${BANK_RATES_SLUG}/`), true);
    assert.doesNotMatch(entry.title, /\bvs\.?\b|\bversus\b/i);
    const source = readFileSync(join(root, "src/content/blog.ts"), "utf8");
    assert.match(source, /slug: "canadian-bank-mortgage-rates-december-2026"/);
  });

  it("quotes the 5-year fixed numbers in rates.json", () => {
    const posted = bigFivePostedMedian(rates).rate as number;
    assert.ok(post.content.includes(`Big Five median posted 5-year fixed: ${pct(posted)}`));
    const bankLow = lowestFromFile(60, "fixed", "uninsured", true);
    const otherLow = lowestFromFile(60, "fixed", "uninsured", false);
    assert.ok(post.content.includes(`Uninsured (20%+ down): ${pct(bankLow)}`));
    assert.ok(post.content.includes(`Uninsured (20%+ down): ${pct(otherLow)}`));
    assert.ok(post.excerpt.includes(pct(posted)) && post.excerpt.includes(pct(bankLow)) && post.excerpt.includes(pct(otherLow)));
    for (const bank of bigFiveFiveYear(rates)) {
      const own = rates.filter((r) => r.lender_slug === bank.slug && r.term_months === 60 && r.rate_type === "fixed" && r.mortgage_type === "uninsured");
      if (own.length) assert.equal(bank.advertised.uninsured, Math.min(...own.map((r) => Number(r.rate))));
    }
  });

  it("checks every term row against rates.json", () => {
    for (const [label, term, type] of [
      ["1-year fixed", 12, "fixed"],
      ["3-year fixed", 36, "fixed"],
      ["5-year variable", 60, "variable"],
    ] as const) {
      const row = post.content.match(new RegExp(`<tr><td>${label}</td><td>([^<]+)</td><td>([^<]+)</td><td>([^<]+)</td>`));
      assert.ok(row, label);
      assert.equal(row[2], pct(lowestFromFile(term, type, "uninsured", true)), label);
      assert.equal(row[3], pct(lowestFromFile(term, type, "uninsured", false)), label);
    }
  });

  it("computes the payment example from the quoted rates", () => {
    const posted = bigFivePostedMedian(rates).rate as number;
    const payment = calculateMonthlyPaymentSemiAnnual(BANK_EXAMPLE_BALANCE, posted, BANK_EXAMPLE_YEARS);
    const cad = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(Math.round(payment));
    assert.ok(post.content.includes(cad));
    assert.match(post.content, /not a forecast/);
  });

  it("pools borrower reports at the Big Five and publishes a median only when N >= 10", () => {
    for (const pooled of pooledBigFiveReports()) {
      const values = community.lenders
        .filter((l: { slug: string }) => BIG5.has(l.slug))
        .flatMap((l: { products: { termMonths: number; rateType: string; rates: number[] }[] }) => l.products)
        .filter((p: { termMonths: number; rateType: string }) => p.termMonths === pooled.term && p.rateType === pooled.type)
        .flatMap((p: { rates: number[] }) => p.rates);
      assert.equal(pooled.n, values.length);
      if (values.length < 10) assert.equal(pooled.median, null);
      else {
        assert.equal(pooled.median, medianOf(values));
        assert.ok(post.content.includes(`${pct(pooled.median as number)}</td><td>${pooled.n}</td>`));
      }
    }
    assert.match(post.content, /self-reported by Canadian borrowers online/);
  });

  it("uses the house labels and links, names no source sites, and has no surname", () => {
    assert.match(post.content, /Insured \(&lt;20% down\)/);
    assert.match(post.content, /Uninsured \(20%\+ down\)/);
    assert.doesNotMatch(post.content + post.excerpt + post.title, /&gt;20%|>20%|under 20% down\)/);
    assert.doesNotMatch(post.content, /reddit|\brfd\b|redflagdeals|forum|thread|username/i);
    assert.doesNotMatch(post.content, /carrothers/i);
    assert.doesNotMatch(post.content, /\bwill (rise|fall|drop|climb)\b|\bforecast(s|ed)? (that|to)\b|\bexpect(ed)? to\b/i);
    for (const href of ["/mortgage-rate-history/", "/trends/", "/rates/5-year-fixed/", "/tools/mortgage-calculator/"]) {
      assert.ok(post.content.includes(`href="${href}"`), href);
    }
  });

  it("flags a rate file more than 3 days old", () => {
    assert.equal(bankRatesPost(rates, dataDate).stale, false);
    const later = new Date(Date.parse(`${dataDate}T00:00:00Z`) + 4 * 86_400_000).toISOString().slice(0, 10);
    const stale = bankRatesPost(rates, later);
    assert.equal(stale.stale, true);
    assert.match(stale.content, /more than 3 days before this page was built/);
  });
});
