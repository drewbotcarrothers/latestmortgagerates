import primeConfig from "../../config/prime_rate.json";
import { communityRates, formatAsOf, formatRate } from "./communityRates";
import { LENDER_COUNT as lenderCount } from "./lenderCount";
import { publishedRates } from "./publishedRates";
import { rateSnapshot } from "./rateSnapshot";
import { calculateRenewalShock } from "./renewalShockMath";
import { countsTowardUninsuredHeadline } from "./uninsuredHeadline";

export interface PressStat {
  label: string;
  value: string;
  detail: string;
}

export interface PressQuote {
  headline: string;
  quote: string;
  sourceUrl: string;
}

export interface PressBrief {
  asOfLabel: string;
  reportedAsOfLabel: string;
  lenderCount: number;
  bocPolicyRate: number;
  primeRate: number;
  primeEffective: string;
  lowestFixed5Uninsured: { rate: number; lender: string } | null;
  lowestFixed5Insured: { rate: number; lender: string } | null;
  big5PostedMedian: number | null;
  reportedMedian5YrFixed: { rate: number; n: number } | null;
  loyaltyTaxBps: number | null;
  fiveYearLoyaltyTaxDollars: number | null;
  stats: PressStat[];
  quotes: PressQuote[];
}

export function buildPressBrief(): PressBrief {
  const uninsured5 = publishedRates
    .filter(
      (r) =>
        r.term_months === 60 &&
        r.rate_type === "fixed" &&
        countsTowardUninsuredHeadline(r as Parameters<typeof countsTowardUninsuredHeadline>[0]) &&
        typeof r.rate === "number"
    )
    .sort((a, b) => a.rate - b.rate)[0];

  const insured5 = publishedRates
    .filter(
      (r) =>
        r.term_months === 60 &&
        r.rate_type === "fixed" &&
        r.mortgage_type === "insured" &&
        typeof r.rate === "number"
    )
    .sort((a, b) => a.rate - b.rate)[0];

  const big5PostedMedian = rateSnapshot.fixed.big5Posted?.rate ?? null;
  const reportedCell = communityRates.windows["30d"].products.find(
    (p) => p.termMonths === 60 && p.rateType === "fixed" && p.insured === "unknown"
  );
  const reportedMedian5YrFixed =
    reportedCell && reportedCell.n >= 10
      ? { rate: reportedCell.median, n: reportedCell.n }
      : null;

  const loyaltyTaxBps =
    big5PostedMedian != null && reportedMedian5YrFixed != null
      ? Math.round((big5PostedMedian - reportedMedian5YrFixed.rate) * 100)
      : null;

  const shockExample =
    big5PostedMedian != null && reportedMedian5YrFixed != null
      ? calculateRenewalShock({
          remainingBalance: 450_000,
          oldRate: 2.19,
          remainingAmortizationYears: 20,
          renewalTermYears: 5,
          postedRate: big5PostedMedian,
          negotiatedMedianRate: reportedMedian5YrFixed.rate,
          bestMarketRate: uninsured5?.rate ?? reportedMedian5YrFixed.rate,
        })
      : null;

  const fiveYearLoyaltyTaxDollars = shockExample
    ? Math.round(shockExample.negotiated.termSavingsVsPosted)
    : null;

  const stats: PressStat[] = [
    {
      label: "Bank of Canada Policy / Prime",
      value: `${primeConfig.boc_policy_rate.toFixed(2)}% / ${primeConfig.prime_rate.toFixed(2)}%`,
      detail: `Effective ${primeConfig.effective}`,
    },
    {
      label: "Lowest Published 5-Yr Fixed (Uninsured)",
      value: uninsured5 ? `${uninsured5.rate.toFixed(2)}%` : "N/A",
      detail: uninsured5 ? `${uninsured5.lender_name} · ${lenderCount} lenders tracked` : "Live daily feed",
    },
    {
      label: "Big 5 Posted 5-Yr Fixed Median",
      value: big5PostedMedian != null ? `${big5PostedMedian.toFixed(2)}%` : "N/A",
      detail: "Benchmark used on initial bank letters & IRD penalties",
    },
    {
      label: "Auto-Renewal Loyalty Tax",
      value:
        loyaltyTaxBps != null && fiveYearLoyaltyTaxDollars != null
          ? `${loyaltyTaxBps} bps ($${fiveYearLoyaltyTaxDollars.toLocaleString("en-CA")})`
          : "Live spread tracked",
      detail:
        reportedMedian5YrFixed != null
          ? `Posted median vs. ${formatRate(reportedMedian5YrFixed.rate)} reported median (N=${reportedMedian5YrFixed.n}) on $450k / 5 yrs`
          : "Posted vs. borrower-reported negotiated spread",
    },
  ];

  const quotes: PressQuote[] = [];
  if (big5PostedMedian != null && reportedMedian5YrFixed != null && fiveYearLoyaltyTaxDollars != null) {
    quotes.push({
      headline: "The Canadian Auto-Renewal Loyalty Tax",
      quote: `As of ${rateSnapshot.asOfLabel}, Canada's Big 5 posted 5-year fixed median sits at ${big5PostedMedian.toFixed(2)}%, while borrowers self-reporting online are negotiating a median of ${formatRate(reportedMedian5YrFixed.rate)} (N = ${reportedMedian5YrFixed.n}) — a ${loyaltyTaxBps}-basis-point gap worth $${fiveYearLoyaltyTaxDollars.toLocaleString("en-CA")} in extra 5-year interest on a $450,000 renewal (LatestMortgageRates.ca).`,
      sourceUrl: "https://latestmortgagerates.ca/real-mortgage-rates/",
    });
  }
  if (uninsured5 && insured5) {
    quotes.push({
      headline: "Insured vs. Uninsured 5-Year Fixed Spread",
      quote: `Across ${lenderCount} Canadian lenders audited on ${rateSnapshot.asOfLabel}, the lowest published insured (<20% down) 5-year fixed rate is ${insured5.rate.toFixed(2)}% (${insured5.lender_name}) versus ${uninsured5.rate.toFixed(2)}% (${uninsured5.lender_name}) for uninsured (20%+ down) borrowers (LatestMortgageRates.ca).`,
      sourceUrl: "https://latestmortgagerates.ca/rates/5-year-fixed/",
    });
  }
  quotes.push({
    headline: "Bank of Canada Policy Rate & Prime Rate",
    quote: `Following the Bank of Canada's ${primeConfig.effective} rate adjustment, Canada's policy overnight rate stands at ${primeConfig.boc_policy_rate.toFixed(2)}% and major bank prime sits at ${primeConfig.prime_rate.toFixed(2)}% (LatestMortgageRates.ca).`,
    sourceUrl: "https://latestmortgagerates.ca/prime-rate/",
  });

  return {
    asOfLabel: rateSnapshot.asOfLabel,
    reportedAsOfLabel: formatAsOf(communityRates.asOf),
    lenderCount,
    bocPolicyRate: primeConfig.boc_policy_rate,
    primeRate: primeConfig.prime_rate,
    primeEffective: primeConfig.effective,
    lowestFixed5Uninsured: uninsured5 ? { rate: uninsured5.rate, lender: uninsured5.lender_name } : null,
    lowestFixed5Insured: insured5 ? { rate: insured5.rate, lender: insured5.lender_name } : null,
    big5PostedMedian,
    reportedMedian5YrFixed,
    loyaltyTaxBps,
    fiveYearLoyaltyTaxDollars,
    stats,
    quotes,
  };
}
