import { calculateMonthlyPaymentSemiAnnual, semiAnnualMonthlyRate } from "./mortgageMath";

export interface RenewalShockInput {
  remainingBalance: number;
  oldRate: number;
  remainingAmortizationYears: number;
  renewalTermYears: number;
  /** Bank auto-renewal posted rate (e.g. Big 5 posted median). */
  postedRate: number;
  /** Borrower-reported negotiated median rate. */
  negotiatedMedianRate: number;
  /** Lowest competitive market rate available to switchers. */
  bestMarketRate: number;
}

export interface RenewalScenario {
  label: string;
  rate: number;
  monthlyPayment: number;
  monthlyDelta: number;
  monthlyDeltaPercent: number;
  annualDelta: number;
  interestOverTerm: number;
  endingBalance: number;
  /** Dollars saved over the renewal term compared to auto-renewing at the posted rate. */
  termSavingsVsPosted: number;
  /** Monthly dollars saved vs. auto-renewing at the posted rate. */
  monthlySavingsVsPosted: number;
}

export interface RenewalShockResult {
  oldMonthlyPayment: number;
  posted: RenewalScenario;
  negotiated: RenewalScenario;
  bestMarket: RenewalScenario;
  /** Extending amortization to 30 years at the negotiated rate (refinance cushion). */
  extended30Yr: {
    monthlyPayment: number;
    monthlyDeltaVsOld: number;
    monthlyReliefVsStandardAmort: number;
    extraInterestOverTermVsStandard: number;
  };
}

function interestAndBalanceSemiAnnual(
  principal: number,
  annualRatePercent: number,
  monthlyPayment: number,
  months: number
): { interest: number; endingBalance: number } {
  const r = semiAnnualMonthlyRate(annualRatePercent);
  let balance = Math.max(0, principal);
  let interest = 0;
  const totalMonths = Math.max(0, Math.round(months));
  for (let i = 0; i < totalMonths && balance > 0.01; i++) {
    const monthInterest = balance * r;
    interest += monthInterest;
    const principalPaid = Math.min(balance, Math.max(0, monthlyPayment - monthInterest));
    balance = Math.max(0, balance - principalPaid);
  }
  return { interest, endingBalance: balance };
}

/**
 * Models 2026-2027 Canadian mortgage renewal payment shock using Canadian
 * semi-annual compounding, comparing auto-renewal at posted rates against
 * borrower-reported negotiated medians and best market rates.
 */
export function calculateRenewalShock(input: RenewalShockInput): RenewalShockResult {
  const principal = Math.max(0, input.remainingBalance);
  const amortYears = Math.max(1, input.remainingAmortizationYears);
  const termMonths = Math.max(12, Math.round(input.renewalTermYears * 12));

  const oldMonthlyPayment = calculateMonthlyPaymentSemiAnnual(principal, input.oldRate, amortYears);

  const buildScenario = (
    label: string,
    rate: number,
    postedBaseline?: { monthlyPayment: number; interestOverTerm: number }
  ): RenewalScenario => {
    const monthlyPayment = calculateMonthlyPaymentSemiAnnual(principal, rate, amortYears);
    const monthlyDelta = monthlyPayment - oldMonthlyPayment;
    const monthlyDeltaPercent =
      oldMonthlyPayment > 0 ? (monthlyDelta / oldMonthlyPayment) * 100 : 0;
    const annualDelta = monthlyDelta * 12;
    const { interest: interestOverTerm, endingBalance } = interestAndBalanceSemiAnnual(
      principal,
      rate,
      monthlyPayment,
      termMonths
    );
    const monthlySavingsVsPosted = postedBaseline
      ? Math.max(0, postedBaseline.monthlyPayment - monthlyPayment)
      : 0;
    const termSavingsVsPosted = postedBaseline
      ? Math.max(0, postedBaseline.interestOverTerm - interestOverTerm)
      : 0;

    return {
      label,
      rate,
      monthlyPayment,
      monthlyDelta,
      monthlyDeltaPercent,
      annualDelta,
      interestOverTerm,
      endingBalance,
      termSavingsVsPosted,
      monthlySavingsVsPosted,
    };
  };

  const posted = buildScenario("Auto-Renew at Bank Posted Rate", input.postedRate);
  const negotiated = buildScenario("Negotiated Borrower Median", input.negotiatedMedianRate, posted);
  const bestMarket = buildScenario("Switch to Best Market Rate", input.bestMarketRate, posted);

  const ext30Payment = calculateMonthlyPaymentSemiAnnual(
    principal,
    input.negotiatedMedianRate,
    30
  );
  const ext30Term = interestAndBalanceSemiAnnual(
    principal,
    input.negotiatedMedianRate,
    ext30Payment,
    termMonths
  );

  return {
    oldMonthlyPayment,
    posted,
    negotiated,
    bestMarket,
    extended30Yr: {
      monthlyPayment: ext30Payment,
      monthlyDeltaVsOld: ext30Payment - oldMonthlyPayment,
      monthlyReliefVsStandardAmort: Math.max(0, negotiated.monthlyPayment - ext30Payment),
      extraInterestOverTermVsStandard: Math.max(
        0,
        ext30Term.interest - negotiated.interestOverTerm
      ),
    },
  };
}
