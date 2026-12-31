import bocHistory from "../../data/boc-policy-rate-history.json";
import bondData from "../../data/bond-yield-5y.json";
import primeConfig from "../../config/prime_rate.json";
import { communityRates, formatRate } from "./communityRates";
import { publishedRates, type PublishedRate } from "./publishedRates";
import { rateSnapshot } from "./rateSnapshot";
import { countsTowardUninsuredHeadline } from "./uninsuredHeadline";

export interface BondObservation {
  date: string;
  yield: number;
}

export interface BocChange {
  date: string;
  rate: number;
}

export interface MarketDriversSnapshot {
  asOfLabel: string;
  bocPolicyRate: number;
  primeRate: number;
  primeEffective: string;
  latestBond: BondObservation;
  bondChange30dBps: number | null;
  bondChange90dBps: number | null;
  bond90dLow: number;
  bond90dHigh: number;
  recentBondSeries: BondObservation[];
  lowestFixed5Insured: { rate: number; lender: string } | null;
  lowestFixed5Uninsured: { rate: number; lender: string } | null;
  lowestVariable5: { rate: number; lender: string } | null;
  insuredBondSpreadBps: number | null;
  uninsuredBondSpreadBps: number | null;
  fixedPressureSignal: {
    label: string;
    tone: "up" | "down" | "flat";
    summary: string;
  };
  reportedFixed5Median: { label: string; n: number } | null;
  recentBocChanges: BocChange[];
  upcomingBocDates2027: string[];
}

export const UPCOMING_BOC_DATES_2027 = [
  "January 27, 2027",
  "March 10, 2027",
  "April 14, 2027",
  "June 2, 2027",
  "July 14, 2027",
  "September 8, 2027",
  "October 27, 2027",
  "December 8, 2027",
];

function pickLowest(
  rows: readonly PublishedRate[],
  predicate: (r: PublishedRate) => boolean,
): { rate: number; lender: string } | null {
  const match = rows
    .filter((r) => typeof r.rate === "number" && r.rate > 0 && predicate(r))
    .sort((a, b) => a.rate - b.rate)[0];
  return match ? { rate: match.rate, lender: match.lender_name } : null;
}

function findObservationDaysBack(
  observations: readonly BondObservation[],
  latestDateIso: string,
  daysBack: number,
): BondObservation | null {
  const targetMs = new Date(`${latestDateIso}T00:00:00Z`).getTime() - daysBack * 86_400_000;
  let best: BondObservation | null = null;
  for (const obs of observations) {
    const ms = new Date(`${obs.date}T00:00:00Z`).getTime();
    if (ms <= targetMs) best = obs;
    else break;
  }
  return best;
}

export function buildMarketDriversSnapshot(): MarketDriversSnapshot {
  const observations = (bondData.observations as BondObservation[]).filter(
    (o) => typeof o.yield === "number" && Number.isFinite(o.yield),
  );
  const latestBond = observations[observations.length - 1] ?? { date: primeConfig.effective, yield: 3.0 };
  const obs30 = findObservationDaysBack(observations, latestBond.date, 30);
  const obs90 = findObservationDaysBack(observations, latestBond.date, 90);

  const bondChange30dBps = obs30 ? Math.round((latestBond.yield - obs30.yield) * 100) : null;
  const bondChange90dBps = obs90 ? Math.round((latestBond.yield - obs90.yield) * 100) : null;

  const recent90 = observations.slice(-65);
  const bond90dLow = Math.min(...recent90.map((o) => o.yield));
  const bond90dHigh = Math.max(...recent90.map((o) => o.yield));

  const lowestFixed5Insured = pickLowest(
    publishedRates,
    (r) => r.term_months === 60 && r.rate_type === "fixed" && r.mortgage_type === "insured",
  );
  const lowestFixed5Uninsured = pickLowest(
    publishedRates,
    (r) =>
      r.term_months === 60 &&
      r.rate_type === "fixed" &&
      countsTowardUninsuredHeadline(r as Parameters<typeof countsTowardUninsuredHeadline>[0]),
  );
  const lowestVariable5 = pickLowest(
    publishedRates,
    (r) => r.term_months === 60 && r.rate_type === "variable",
  );

  const insuredBondSpreadBps = lowestFixed5Insured
    ? Math.round((lowestFixed5Insured.rate - latestBond.yield) * 100)
    : null;
  const uninsuredBondSpreadBps = lowestFixed5Uninsured
    ? Math.round((lowestFixed5Uninsured.rate - latestBond.yield) * 100)
    : null;

  let fixedPressureSignal: MarketDriversSnapshot["fixedPressureSignal"];
  if (bondChange30dBps != null && bondChange30dBps >= 15) {
    fixedPressureSignal = {
      label: "Upward Fixed-Rate Pressure",
      tone: "up",
      summary: `The 5-year GoC bond yield climbed +${bondChange30dBps} bps over the past 30 days to ${latestBond.yield.toFixed(2)}%, raising lender funding costs and increasing the odds of fixed-rate hikes.`,
    };
  } else if (bondChange30dBps != null && bondChange30dBps <= -15) {
    fixedPressureSignal = {
      label: "Downward Fixed-Rate Pressure",
      tone: "down",
      summary: `The 5-year GoC bond yield dropped ${bondChange30dBps} bps over the past 30 days to ${latestBond.yield.toFixed(2)}%, giving Canadian lenders room to trim 5-year fixed specials.`,
    };
  } else {
    fixedPressureSignal = {
      label: "Fixed-Rate Funding Stable",
      tone: "flat",
      summary: `The 5-year GoC bond yield moved ${bondChange30dBps != null ? `${bondChange30dBps >= 0 ? "+" : ""}${bondChange30dBps} bps` : "modestly"} over the past 30 days (${latestBond.yield.toFixed(2)}%), keeping lender fixed funding costs broadly range-bound.`,
    };
  }

  const reportedCell = communityRates.windows["30d"].products.find(
    (p) => p.termMonths === 60 && p.rateType === "fixed" && p.insured === "unknown",
  );
  const reportedFixed5Median =
    reportedCell && reportedCell.n >= 10
      ? { label: formatRate(reportedCell.median), n: reportedCell.n }
      : null;

  const recentBocChanges = [...(bocHistory.changes as BocChange[])].slice(-10).reverse();

  return {
    asOfLabel: rateSnapshot.asOfLabel,
    bocPolicyRate: primeConfig.boc_policy_rate,
    primeRate: primeConfig.prime_rate,
    primeEffective: primeConfig.effective,
    latestBond,
    bondChange30dBps,
    bondChange90dBps,
    bond90dLow,
    bond90dHigh,
    recentBondSeries: recent90,
    lowestFixed5Insured,
    lowestFixed5Uninsured,
    lowestVariable5,
    insuredBondSpreadBps,
    uninsuredBondSpreadBps,
    fixedPressureSignal,
    reportedFixed5Median,
    recentBocChanges,
    upcomingBocDates2027: UPCOMING_BOC_DATES_2027,
  };
}
