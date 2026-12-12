import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  amortizationByYearSemiAnnual,
  calculateMonthlyPaymentSemiAnnual,
  semiAnnualPeriodRate,
} from "./mortgageMath.ts";
import { createSitemapLastmodResolver } from "./sitemapLastmod.mjs";

const root = fileURLToPath(new URL("../..", import.meta.url));
const read = (rel: string) => readFileSync(join(root, rel), "utf8");

describe("Phase 1 technical SEO & data fixes", () => {
  it("tracks the December 9, 2026 Bank of Canada hike (2.75% policy / 4.95% prime)", () => {
    const config = JSON.parse(read("config/prime_rate.json"));
    assert.equal(config.boc_policy_rate, 2.75);
    assert.equal(config.prime_rate, 4.95);
    assert.equal(config.effective, "2026-12-10");
  });

  it("deduplicates JSON-LD schemas and fixes StructuredData template/stale copy bugs", () => {
    const structured = read("src/components/StructuredData.tsx");
    assert.doesNotMatch(structured, /"[^"\n]*\$\{uniqueLenders\.length\}[^"\n]*"/);
    assert.doesNotMatch(structured, /\bMCAP\b/);
    assert.doesNotMatch(structured, /"@type":\s*"Organization"/);
    assert.doesNotMatch(structured, /"@type":\s*"WebSite"/);
    assert.match(structured, /December 9, 2026/);

    const layout = read("src/layouts/BaseLayout.astro");
    assert.match(layout, /https:\/\/latestmortgagerates\.ca\/og-image\.png/);
    assert.match(layout, /#\/schema\/Organization\/1/);
    assert.match(layout, /#\/schema\/WebSite\/1/);
  });

  it("ships a genuine 1200x630 PNG at public/og-image.png", () => {
    const buf = readFileSync(join(root, "public/og-image.png"));
    // PNG signature + IHDR width/height bytes 16..24
    assert.equal(buf.toString("hex", 0, 8), "89504e470d0a1a0a");
    assert.equal(buf.readUInt32BE(16), 1200);
    assert.equal(buf.readUInt32BE(20), 630);
  });

  it("assigns truthful per-route sitemap lastmod values instead of build time for static pages", () => {
    const resolve = createSitemapLastmodResolver(root);
    const metadata = JSON.parse(read("data/metadata.json"));
    const community = JSON.parse(read("src/data/community-rates.json"));

    assert.equal(resolve("/"), metadata.last_updated);
    assert.equal(resolve("/lenders/td/"), metadata.last_updated);
    assert.equal(resolve("/rates/5-year-fixed/"), metadata.last_updated);
    assert.equal(resolve("/compare/td-vs-rbc/"), metadata.last_updated);
    assert.equal(resolve("/real-mortgage-rates/"), `${community.asOf}T00:00:00.000Z`);
    assert.equal(resolve("/blog/bank-of-canada-raises-rate-december-2026/"), "2026-12-09T00:00:00.000Z");
    assert.equal(resolve("/about/"), undefined);
    assert.equal(resolve("/disclaimer/"), undefined);
    assert.equal(resolve("/privacy/"), undefined);
  });

  it("uses Canadian semi-annual compounding in MortgageCalculator and schedule helpers", () => {
    const calc = read("src/components/MortgageCalculator.tsx");
    assert.match(calc, /Math\.pow\(1 \+ semiAnnualRate, 1 \/ 6\) - 1/);
    assert.match(calc, /Math\.pow\(1 \+ semiAnnualRate, 2 \/ paymentsPerYear\) - 1/);

    const payment = calculateMonthlyPaymentSemiAnnual(500_000, 4.39, 25);
    assert.equal(Number(payment.toFixed(2)), 2736.87);

    const biweeklyRate = semiAnnualPeriodRate(4.5, 26);
    assert.ok(biweeklyRate > 0 && biweeklyRate < 0.002);

    const rows = amortizationByYearSemiAnnual(400_000, 4.5, 25, 5);
    assert.equal(rows.length, 5);
    assert.ok(rows[0].interest > rows[0].principalPaid);
    assert.ok(rows[4].balance < 360_000);
  });

  it("wires ?search= into HomePage and removes hardcoded counts in TrendsPageClient", () => {
    assert.match(read("src/views/HomePage.tsx"), /URLSearchParams\(window\.location\.search\)\.get\("search"\)/);
    const trends = read("src/views/trends/TrendsPageClient.tsx");
    assert.doesNotMatch(trends, /\{34\}\+/);
    assert.doesNotMatch(trends, /213\+/);
  });
});
