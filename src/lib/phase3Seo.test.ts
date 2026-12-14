import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  BANK_IRD_PROFILES,
  BANK_PENALTY_KEYS,
  calculateBankSpecificPenalty,
  nearestStandardTermMonths,
} from "./bankPenaltyMath.ts";
import { buildPressBrief } from "./pressBrief.ts";
import { calculateRenewalShock } from "./renewalShockMath.ts";
import { isIndexablePath } from "./sitemapFilter.mjs";
import { TOOL_LINKS } from "./siteLinks.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const FORBIDDEN = /reddit|redflagdeals|red flag deals|\brfd\b|carrothers/i;

describe("Phase 3 link magnets, widgets, and press hub", () => {
  it("models Big 5 posted-rate discount IRD trap accurately against a fair-penalty monoline", () => {
    assert.equal(BANK_PENALTY_KEYS.length, 6);
    for (const key of BANK_PENALTY_KEYS) {
      assert.match(BANK_IRD_PROFILES[key].lenderHref, /^\/lenders\/[a-z0-9-]+\/$/);
    }
    assert.equal(nearestStandardTermMonths(30), 24);
    assert.equal(nearestStandardTermMonths(35), 36);

    // Fixed rate break where posted-rate discount IRD exceeds monoline discounted IRD
    const fixedBreak = calculateBankSpecificPenalty({
      lenderKey: "td",
      mortgageBalance: 400_000,
      contractRate: 5.29,
      mortgageType: "fixed",
      monthsRemaining: 30,
      originalPostedRate: 6.79,
      comparisonPostedRate: 5.89,
      monolineComparisonRate: 4.59,
    });
    assert.equal(fixedBreak.bindingMethod, "Posted-Rate IRD");
    assert.equal(Math.round(fixedBreak.bankFinalPenalty), 9000);
    assert.equal(Math.round(fixedBreak.monolineFinalPenalty), 7000);
    assert.equal(Math.round(fixedBreak.postedIrdTrapPremium), 2000);

    // Variable mortgage break uses 3 months' interest with zero IRD trap
    const variableBreak = calculateBankSpecificPenalty({
      lenderKey: "rbc",
      mortgageBalance: 400_000,
      contractRate: 4.6,
      mortgageType: "variable",
      monthsRemaining: 30,
      originalPostedRate: 6.79,
      comparisonPostedRate: 5.89,
      monolineComparisonRate: 4.59,
    });
    assert.equal(variableBreak.bindingMethod, "3 Months Interest");
    assert.equal(variableBreak.bankIrd, 0);
    assert.equal(variableBreak.postedIrdTrapPremium, 0);
  });

  it("models 2026-2027 Renewal Payment Shock and loyalty tax accurately", () => {
    const shock = calculateRenewalShock({
      remainingBalance: 450_000,
      oldRate: 2.19,
      remainingAmortizationYears: 20,
      renewalTermYears: 5,
      postedRate: 6.09,
      negotiatedMedianRate: 4.49,
      bestMarketRate: 4.19,
    });
    assert.ok(shock.oldMonthlyPayment > 2000 && shock.oldMonthlyPayment < 2600);
    assert.ok(shock.posted.monthlyDelta > shock.negotiated.monthlyDelta);
    assert.ok(shock.negotiated.monthlyDelta > shock.bestMarket.monthlyDelta);
    assert.ok(
      shock.negotiated.termSavingsVsPosted > 25_000,
      "Negotiating from 6.09% posted to 4.49% on $450k should save >$25k over 5 yrs"
    );
    assert.ok(
      shock.bestMarket.termSavingsVsPosted > shock.negotiated.termSavingsVsPosted,
      "Best market rate should save even more than negotiated median"
    );
    assert.ok(
      shock.extended30Yr.monthlyReliefVsStandardAmort > 300,
      "Extending from 20yr to 30yr amortization should provide meaningful monthly relief"
    );
  });

  it("builds live Press & Data Brief metrics and indexable routes", () => {
    const brief = buildPressBrief();
    assert.ok(brief.lenderCount >= 20);
    assert.ok(brief.stats.length >= 4);
    assert.ok(brief.quotes.length >= 2);
    assert.ok(brief.bocPolicyRate > 0 && brief.primeRate > brief.bocPolicyRate);

    assert.equal(
      existsSync(join(root, "src/pages/tools/renewal-payment-shock-calculator/index.astro")),
      true
    );
    assert.equal(isIndexablePath("/tools/renewal-payment-shock-calculator/"), true);
    assert.ok(TOOL_LINKS.some((t) => t.href === "/tools/renewal-payment-shock-calculator/"));

    assert.equal(existsSync(join(root, "src/pages/press/index.astro")), true);
    assert.equal(isIndexablePath("/press/"), true);

    assert.equal(existsSync(join(root, "src/pages/embed/live-rates/index.astro")), true);
    assert.equal(isIndexablePath("/embed/live-rates/"), false);
    assert.equal(isIndexablePath("/widget/"), false);
  });

  it("wires shareable Renewal Grade Card and anonymous rate submission into RenewalOfferChecker", () => {
    const checker = readFileSync(
      join(root, "src/components/community/RenewalOfferChecker.tsx"),
      "utf8"
    );
    assert.match(checker, /RenewalGradeCard/);
    assert.match(checker, /RateSubmissionPanel/);
  });

  it("keeps all Phase 3 source files free of forbidden terms", () => {
    const files = [
      "src/lib/bankPenaltyMath.ts",
      "src/components/MortgagePenaltyCalculator.tsx",
      "src/lib/renewalShockMath.ts",
      "src/components/RenewalShockCalculator.tsx",
      "src/views/tools/renewal-payment-shock-calculator/Page.tsx",
      "src/components/community/RenewalGradeCard.tsx",
      "src/components/community/RateSubmissionPanel.tsx",
      "src/views/embed/LiveRatesEmbed.tsx",
      "src/views/widget/WidgetPage.tsx",
      "src/lib/pressBrief.ts",
      "src/views/press/PressHubPage.tsx",
    ];
    for (const rel of files) {
      const content = readFileSync(join(root, rel), "utf8");
      assert.doesNotMatch(content, FORBIDDEN, `Forbidden term found in ${rel}`);
    }
  });
});
