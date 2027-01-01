import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  buildMarketPulse,
  computeMonthlyPayment,
  computeReturningVisitDelta,
  filtersForIntent,
  findLenderCompareHref,
  formatShortPrincipal,
  gradeInlineRenewalOffer,
  PAYMENT_PRESETS,
} from "./homepageEngagement.ts";
import { DEFAULT_HOMEPAGE_FILTERS } from "./homepageRates.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

function read(path: string): string {
  return readFileSync(join(root, path), "utf8");
}

describe("homepage engagement & retention helpers", () => {
  it("computes semi-annual monthly payments across mortgage presets", () => {
    assert.deepEqual([...PAYMENT_PRESETS], [300_000, 500_000, 750_000, 1_000_000]);
    assert.equal(formatShortPrincipal(300_000), "$300k");
    assert.equal(formatShortPrincipal(1_000_000), "$1M");
    const p500 = computeMonthlyPayment(500_000, 4.34, 25);
    const p1m = computeMonthlyPayment(1_000_000, 4.34, 25);
    assert.equal(p500, 2723.07);
    assert.equal(Math.round(p1m), Math.round(p500 * 2));
  });

  it("maps borrower intents to the right table filters", () => {
    const refi = filtersForIntent("refinancing", DEFAULT_HOMEPAGE_FILTERS);
    assert.equal(refi.term, "60");
    assert.equal(refi.mortgageType, "uninsured");

    const buying = filtersForIntent("buying", { ...DEFAULT_HOMEPAGE_FILTERS, mortgageType: "uninsured" });
    assert.equal(buying.mortgageType, "all");

    const renewing = filtersForIntent("renewing", DEFAULT_HOMEPAGE_FILTERS);
    assert.equal(renewing.term, "60");
  });

  it("grades inline renewal offers from A+ to D with deep-link and 5-year savings", () => {
    const top = gradeInlineRenewalOffer({
      offeredRate: 4.10,
      rateType: "fixed",
      medianRate: 4.35,
      lowestRate: 4.09,
    });
    assert.equal(top?.grade, "A+");
    assert.equal(top?.checkerHref, "/tools/renewal-offer-checker/?rate=4.10&type=fixed");

    const loyaltyTax = gradeInlineRenewalOffer({
      offeredRate: 5.05,
      rateType: "fixed",
      medianRate: 4.35,
      lowestRate: 4.09,
      principal: 500_000,
    });
    assert.equal(loyaltyTax?.grade, "D");
    assert.ok((loyaltyTax?.fiveYearSavingsVsLowest ?? 0) > 10_000);
    assert.equal(loyaltyTax?.deltaVsMedianBps, 70);

    assert.equal(
      gradeInlineRenewalOffer({ offeredRate: 99, rateType: "fixed", medianRate: 4.35, lowestRate: 4.09 }),
      null,
    );
  });

  it("resolves lender-vs-lender compare routes in either slug order", () => {
    assert.equal(findLenderCompareHref("td", "rbc"), "/compare/td-vs-rbc/");
    assert.equal(findLenderCompareHref("rbc", "td"), "/compare/td-vs-rbc/");
    assert.equal(findLenderCompareHref("td", "td"), null);
  });

  it("builds live Market Pulse with accurate BoC countdown", () => {
    const pulse = buildMarketPulse("2027-01-01T12:00:00Z");
    assert.equal(pulse.nextDecisionIso, "2027-01-27");
    assert.equal(pulse.daysUntilDecision, 26);
    assert.equal(pulse.includesMpr, true);
    assert.ok(pulse.bocPolicyRate > 0);
    assert.ok(pulse.primeRate > pulse.bocPolicyRate);
    assert.ok(pulse.bondYield5y > 0);
  });

  it("builds returning-visitor rate-delta banner only after 24+ hours", () => {
    const sameDay = computeReturningVisitDelta(
      {
        lastVisitedIso: "2027-01-01T10:00:00Z",
        intent: "renewing",
        principal: 500_000,
        lastFixed5: 4.19,
        lastVariable5: 3.95,
      },
      { nowIso: "2027-01-01T18:00:00Z", fixed5: 4.09, variable5: 3.95 },
    );
    assert.equal(sameDay, null);

    const threeDaysLater = computeReturningVisitDelta(
      {
        lastVisitedIso: "2026-12-29T10:00:00Z",
        intent: "renewing",
        principal: 500_000,
        lastFixed5: 4.19,
        lastVariable5: 3.95,
      },
      { nowIso: "2027-01-01T18:00:00Z", fixed5: 4.09, variable5: 3.95 },
    );
    assert.ok(threeDaysLater);
    assert.equal(threeDaysLater.daysSinceLastVisit, 3);
    assert.equal(threeDaysLater.fixedDeltaBps, -10);
    assert.match(threeDaysLater.summary, /dropped 10 bps to 4\.09%/);
  });

  it("wires all new GA4 retention and engagement events on the homepage without forbidden words", () => {
    const home = read("src/views/HomePage.tsx");
    const checker = read("src/components/community/RenewalOfferChecker.tsx");
    for (const eventName of [
      "homepage_intent_select",
      "payment_hook_interact",
      "inline_renewal_grade",
      "lender_compare_launch",
      "renewal_calendar_download",
      "rate_alert_submit",
      "market_pulse_click",
      "returning_visitor_view",
    ]) {
      assert.match(home, new RegExp(eventName), eventName);
    }
    assert.match(checker, /URLSearchParams\(window\.location\.search\)/);
    assert.equal(/reddit|redflagdeals|red flag deals|\brfd\b|carrothers/i.test(home), false);
  });
});
