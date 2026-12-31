import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  BENCHMARK_CITIES,
  buildCityIncomeTable,
  calculateIncomeNeeded,
  cmhcPremiumRateForDownPayment,
  minimumCanadianDownPayment,
} from "./incomeNeeded.ts";
import { INDEXED_CITY_SLUGS } from "./indexedCities.mjs";
import { buildLlmsTxt } from "./llmsTxt.ts";
import { buildMarketDriversSnapshot } from "./marketDrivers.ts";
import { buildRenewalWaveCohorts } from "./renewalWaveTracker.ts";
import { isIndexablePath } from "./sitemapFilter.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const FORBIDDEN = /reddit|redflagdeals|red flag deals|\brfd\b|carrothers/i;

function read(rel: string): string {
  return readFileSync(join(root, rel), "utf8");
}

describe("High-ROI housing & market bridge hubs", () => {
  it("computes Canadian minimum down payments, CMHC tiers, and OSFI B-20 qualifying income accurately", () => {
    assert.equal(minimumCanadianDownPayment(400_000), 20_000);
    assert.equal(minimumCanadianDownPayment(800_000), 55_000);
    assert.equal(minimumCanadianDownPayment(1_500_000), 300_000);

    assert.equal(cmhcPremiumRateForDownPayment(0.05), 0.04);
    assert.equal(cmhcPremiumRateForDownPayment(0.1), 0.031);
    assert.equal(cmhcPremiumRateForDownPayment(0.15), 0.028);
    assert.equal(cmhcPremiumRateForDownPayment(0.2), 0);

    const high = calculateIncomeNeeded({
      homePrice: 1_000_000,
      contractRate: 4.5,
      downPaymentMode: "twenty_percent",
      amortizationYears: 25,
    });
    const lowerRate = calculateIncomeNeeded({
      homePrice: 1_000_000,
      contractRate: 4.0,
      downPaymentMode: "twenty_percent",
      amortizationYears: 25,
    });
    assert.equal(high.stressTestRate, 6.5);
    assert.equal(high.isInsured, false);
    assert.equal(high.cmhcPremium, 0);
    assert.ok(high.minimumAnnualIncome > lowerRate.minimumAnnualIncome);

    // Covers all 15 indexed cities 1:1
    assert.deepEqual(
      BENCHMARK_CITIES.map((c) => c.slug).sort(),
      [...INDEXED_CITY_SLUGS].sort(),
    );
    const table = buildCityIncomeTable({
      contractRate: 4.49,
      downPaymentMode: "twenty_percent",
    });
    assert.equal(table.length, 15);
    assert.ok(table.every((r) => r.minimumAnnualIncome > 70_000));
  });

  it("builds live Market Drivers snapshot from BoC and 5-year GoC bond JSON feeds", () => {
    const snap = buildMarketDriversSnapshot();
    assert.ok(snap.bocPolicyRate > 0);
    assert.ok(snap.primeRate > snap.bocPolicyRate);
    assert.ok(snap.latestBond.yield > 0);
    assert.ok(snap.recentBondSeries.length >= 20);
    assert.ok(snap.upcomingBocDates2027.length === 8);
    assert.ok(snap.recentBocChanges.length >= 5);
    assert.ok(snap.uninsuredBondSpreadBps == null || snap.uninsuredBondSpreadBps > 0);
  });

  it("models 2026-2027 renewal wave cohorts distinguishing pandemic shock from 3-yr relief", () => {
    const cohorts = buildRenewalWaveCohorts({
      balance: 450_000,
      remainingAmortizationYears: 20,
      renewalTermYears: 5,
      postedRate: 6.09,
      negotiatedRate: 4.49,
      bestMarketRate: 4.19,
    });
    assert.equal(cohorts.length, 4);
    const pandemic = cohorts[0];
    const peak3Yr = cohorts[2];
    assert.ok(pandemic.shock.negotiated.monthlyDelta > 400);
    assert.ok(peak3Yr.shock.negotiated.monthlyDelta < -150);
    assert.ok(pandemic.shock.bestMarket.termSavingsVsPosted > 30_000);
  });

  it("exposes all 3 indexable Astro routes, llms.txt entries, and zero forbidden terms", () => {
    const routes = [
      { path: "/income-needed-to-buy-a-home-canada/", file: "src/pages/income-needed-to-buy-a-home-canada/index.astro" },
      { path: "/mortgage-market-drivers/", file: "src/pages/mortgage-market-drivers/index.astro" },
      { path: "/mortgage-renewal-wave-tracker/", file: "src/pages/mortgage-renewal-wave-tracker/index.astro" },
    ];
    const llms = buildLlmsTxt();
    for (const r of routes) {
      assert.equal(existsSync(join(root, r.file)), true, `Missing ${r.file}`);
      assert.equal(isIndexablePath(r.path), true, `${r.path} must be indexable`);
      assert.ok(llms.includes(r.path), `llms.txt missing ${r.path}`);
    }

    const files = [
      "src/lib/incomeNeeded.ts",
      "src/components/IncomeNeededTool.tsx",
      "src/views/data/IncomeNeededPage.tsx",
      "src/lib/marketDrivers.ts",
      "src/views/data/MarketDriversPage.tsx",
      "src/lib/renewalWaveTracker.ts",
      "src/components/RenewalWaveCohortTool.tsx",
      "src/views/data/RenewalWaveTrackerPage.tsx",
    ];
    for (const rel of files) {
      assert.doesNotMatch(read(rel), FORBIDDEN, `Forbidden term in ${rel}`);
    }
  });
});
