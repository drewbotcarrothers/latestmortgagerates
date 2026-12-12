import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { COMPARISONS } from "../content/comparisons.ts";
import { RATE_HUB_CONFIGS, type RateHubSlug } from "../content/rateHubConfigs.ts";
import { isIndexablePath } from "./sitemapFilter.mjs";
import { calculateManulifeOneComparison } from "./manulifeOneMath.ts";
import { RATE_HUBS, TOOL_LINKS } from "./siteLinks.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

const NEW_RATE_HUB_SLUGS: RateHubSlug[] = [
  "3-year-fixed",
  "renewal",
  "refinance",
  "ontario",
  "bc",
  "alberta",
  "quebec",
];

const FORBIDDEN = /reddit|redflagdeals|red flag deals|\brfd\b|carrothers/i;

describe("Phase 2 SEO expansion", () => {
  it("ships all 7 new commercial and provincial rate hubs as indexable Astro routes", () => {
    for (const slug of NEW_RATE_HUB_SLUGS) {
      const routeFile = join(root, `src/pages/rates/${slug}/index.astro`);
      assert.equal(existsSync(routeFile), true, `Missing route file ${routeFile}`);
      assert.equal(isIndexablePath(`/rates/${slug}/`), true, `/rates/${slug}/ must be indexable`);
      assert.ok(RATE_HUB_CONFIGS[slug], `Missing config for ${slug}`);
      assert.ok(
        RATE_HUBS.some((h) => h.href === `/rates/${slug}/`),
        `RATE_HUBS missing /rates/${slug}/`
      );
    }
  });

  it("expands /compare/ to at least 28 matchups covering all 10 Big 5 bank pairs", () => {
    assert.ok(COMPARISONS.length >= 28, `Expected >= 28 comparisons, found ${COMPARISONS.length}`);
    const slugs = new Set(COMPARISONS.map((c) => c.slug));
    const bigFivePairs = [
      "td-vs-rbc",
      "bmo-vs-cibc",
      "rbc-vs-scotiabank",
      "rbc-vs-bmo",
      "rbc-vs-cibc",
      "td-vs-scotiabank",
      "td-vs-bmo",
      "td-vs-cibc",
      "bmo-vs-scotiabank",
      "cibc-vs-scotiabank",
    ];
    for (const pair of bigFivePairs) {
      assert.ok(slugs.has(pair), `Missing Big 5 comparison: ${pair}`);
    }
    const strategicPairs = [
      "wealthsimple-vs-rbc",
      "nesto-vs-truenorth",
      "vancity-vs-coastcapital",
      "meridian-vs-td",
      "atb-vs-rbc",
      "firstnational-vs-td",
      "manulife-vs-td",
    ];
    for (const pair of strategicPairs) {
      assert.ok(slugs.has(pair), `Missing strategic comparison: ${pair}`);
    }
  });

  it("ships the Manulife One calculator route, internal links, and accurate math engine", () => {
    const routeFile = join(root, "src/pages/tools/manulife-one-calculator/index.astro");
    assert.equal(existsSync(routeFile), true, "Missing Manulife One calculator Astro route");
    assert.equal(isIndexablePath("/tools/manulife-one-calculator/"), true);
    assert.ok(TOOL_LINKS.some((t) => t.href === "/tools/manulife-one-calculator/"));

    const lenderSeoSource = readFileSync(join(root, "src/lib/lenderSeo.ts"), "utf8");
    assert.match(lenderSeoSource, /\/tools\/manulife-one-calculator\//);

    const toolsIndexSource = readFileSync(join(root, "src/views/tools/ToolsIndex.tsx"), "utf8");
    assert.match(toolsIndexSource, /\/tools\/manulife-one-calculator\//);

    // Zero cash-flow surplus: higher Manulife One Base Rate + monthly fee must cost MORE than lower fixed rate
    const tightBudget = calculateManulifeOneComparison({
      mortgageBalance: 400_000,
      amortizationYears: 25,
      traditionalRate: 4.49,
      manulifeBaseRate: 5.2,
      monthlyNetIncome: 7_200,
      monthlyNonMortgageExpenses: 5_000,
      monthlyAccountFee: 16.95,
    });
    assert.ok(
      tightBudget.netFiveYearSavingsVsTraditional < 0,
      "Higher Manulife One rate with ~zero surplus should cost more over 5 years than a lower fixed rate"
    );

    // Strong positive surplus ($2,500+/mo beyond traditional payment): Manulife One saves interest & pays off faster vs standard fixed
    const highSurplus = calculateManulifeOneComparison({
      mortgageBalance: 400_000,
      amortizationYears: 25,
      traditionalRate: 4.49,
      manulifeBaseRate: 5.2,
      monthlyNetIncome: 11_000,
      monthlyNonMortgageExpenses: 5_000,
      monthlyAccountFee: 16.95,
    });
    assert.ok(
      highSurplus.netFiveYearSavingsVsTraditional > 0,
      "High monthly cash-flow surplus should save 5-year interest vs standard traditional mortgage"
    );
    assert.ok(
      highSurplus.manulifeOne.endingBalance < highSurplus.traditional.endingBalance,
      "High surplus should end year 5 with a lower balance on Manulife One"
    );
    assert.ok(
      (highSurplus.monthsSavedVsTraditional ?? 0) > 60,
      "High surplus should shave years off payoff timeline vs standard fixed mortgage"
    );

    // Negative surplus warning flag triggers when cash flow cannot cover monthly interest
    const negativeFlow = calculateManulifeOneComparison({
      mortgageBalance: 500_000,
      amortizationYears: 25,
      traditionalRate: 4.49,
      manulifeBaseRate: 5.2,
      monthlyNetIncome: 5_000,
      monthlyNonMortgageExpenses: 4_000,
      monthlyAccountFee: 16.95,
    });
    assert.equal(negativeFlow.manulifeOne.negativeAmortization, true);
  });

  it("keeps all new Phase 2 files free of forbidden words", () => {
    const filesToCheck = [
      "src/content/rateHubConfigs.ts",
      "src/views/rates/RateHubPage.tsx",
      "src/content/lenderComparisonsExtra.ts",
      "src/lib/manulifeOneMath.ts",
      "src/components/ManulifeOneCalculator.tsx",
      "src/views/tools/manulife-one-calculator/Page.tsx",
      "src/lib/lenderSeo.ts",
    ];
    for (const rel of filesToCheck) {
      const content = readFileSync(join(root, rel), "utf8");
      assert.doesNotMatch(content, FORBIDDEN, `Forbidden term found in ${rel}`);
    }
  });
});
