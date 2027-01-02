import bocAnnouncements from "../../data/boc-announcements.json";
import { COMPARISONS } from "../content/comparisons";
import { compareHref } from "./compare";
import { formatLongDate } from "./dataFormat";
import {
  DEFAULT_HOMEPAGE_FILTERS,
  PAYMENT_YEARS,
  formatCad,
  type HomepageFilters,
} from "./homepageRates";
import { buildMarketDriversSnapshot } from "./marketDrivers";
import { calculateMonthlyPaymentSemiAnnual } from "./mortgageMath";

export type HomepageIntent = "all" | "buying" | "renewing" | "refinancing";

export const PAYMENT_PRESETS = [300_000, 500_000, 750_000, 1_000_000] as const;

export const VISIT_STORAGE_KEY = "lmr_visit_state_v1";

export interface StoredVisitState {
  lastVisitedIso: string;
  intent: HomepageIntent;
  principal: number;
  lastFixed5: number | null;
  lastVariable5: number | null;
}

export interface ReturningVisitBanner {
  daysSinceLastVisit: number;
  lastVisitedLabel: string;
  fixedDeltaBps: number | null;
  variableDeltaBps: number | null;
  summary: string;
}

export interface IntentMeta {
  id: HomepageIntent;
  label: string;
  badge: string;
  helperText: string;
  ctaLabel: string;
  ctaHref: string;
}

export const HOMEPAGE_INTENTS: readonly IntentMeta[] = [
  {
    id: "all",
    label: "All rates",
    badge: "Default",
    helperText: "Comparing lowest 5-year fixed and variable specials across Canada.",
    ctaLabel: "See 5-year bond drivers →",
    ctaHref: "/mortgage-market-drivers/",
  },
  {
    id: "buying",
    label: "Buying a home",
    badge: "Purchase",
    helperText: "Compare insured (<20% down) vs. uninsured (20%+ down) rates side by side.",
    ctaLabel: "Income needed by city →",
    ctaHref: "/income-needed-to-buy-a-home-canada/",
  },
  {
    id: "renewing",
    label: "Renewing",
    badge: "2026–2027 Wave",
    helperText: "Check your bank's renewal letter against Canada's negotiated medians before signing.",
    ctaLabel: "Model renewal payment shock →",
    ctaHref: "/tools/renewal-payment-shock-calculator/",
  },
  {
    id: "refinancing",
    label: "Refinancing",
    badge: "Uninsured",
    helperText: "Filtered to uninsured rates (20%+ equity). Factor in break penalties before switching.",
    ctaLabel: "Run refinance break-even →",
    ctaHref: "/tools/refinance-calculator/",
  },
];

export function filtersForIntent(intent: HomepageIntent, current: HomepageFilters): HomepageFilters {
  if (intent === "refinancing") {
    return { ...current, term: "60", mortgageType: "uninsured" };
  }
  if (intent === "buying" || intent === "renewing") {
    return { ...current, term: "60", mortgageType: "all" };
  }
  return { ...DEFAULT_HOMEPAGE_FILTERS, lenderQuery: current.lenderQuery };
}

export function computeMonthlyPayment(principal: number, annualRate: number, years = PAYMENT_YEARS): number {
  const safePrincipal = Math.max(50_000, Math.min(5_000_000, principal));
  return Number(calculateMonthlyPaymentSemiAnnual(safePrincipal, annualRate, years).toFixed(2));
}

export function formatShortPrincipal(amount: number): string {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    return Number.isInteger(millions) ? `$${millions}M` : `$${millions.toFixed(1)}M`;
  }
  return `$${Math.round(amount / 1_000)}k`;
}

export interface InlineRenewalGrade {
  offeredRate: number;
  grade: "A+" | "A" | "B" | "C" | "D";
  tone: "emerald" | "teal" | "amber" | "rose";
  headline: string;
  detail: string;
  deltaVsMedianBps: number;
  fiveYearSavingsVsLowest: number;
  checkerHref: string;
}

export function gradeInlineRenewalOffer(options: {
  offeredRate: number;
  rateType: "fixed" | "variable";
  medianRate: number;
  lowestRate: number;
  principal?: number;
}): InlineRenewalGrade | null {
  const { offeredRate, rateType, medianRate, lowestRate } = options;
  if (!Number.isFinite(offeredRate) || offeredRate < 1.5 || offeredRate > 12) return null;

  const principal = options.principal ?? 500_000;
  const deltaVsMedianBps = Math.round((offeredRate - medianRate) * 100);
  const monthlyOffered = calculateMonthlyPaymentSemiAnnual(principal, offeredRate, PAYMENT_YEARS);
  const monthlyLowest = calculateMonthlyPaymentSemiAnnual(principal, lowestRate, PAYMENT_YEARS);
  const fiveYearSavingsVsLowest = Math.max(0, Math.round((monthlyOffered - monthlyLowest) * 60));

  let grade: InlineRenewalGrade["grade"];
  let tone: InlineRenewalGrade["tone"];
  let headline: string;

  if (deltaVsMedianBps <= -15) {
    grade = "A+";
    tone = "emerald";
    headline = `Top-tier offer (${Math.abs(deltaVsMedianBps)} bps below Canada's median)`;
  } else if (deltaVsMedianBps <= 0) {
    grade = "A";
    tone = "emerald";
    headline =
      deltaVsMedianBps === 0
        ? "Right at Canada's borrower-reported median"
        : `Beats Canada's median by ${Math.abs(deltaVsMedianBps)} bps`;
  } else if (deltaVsMedianBps <= 15) {
    grade = "B";
    tone = "teal";
    headline = `${deltaVsMedianBps} bps above median — decent, still negotiable`;
  } else if (deltaVsMedianBps <= 40) {
    grade = "C";
    tone = "amber";
    headline = `${deltaVsMedianBps} bps above median — push back before signing`;
  } else {
    grade = "D";
    tone = "rose";
    headline = `${deltaVsMedianBps} bps above median — loyalty tax warning`;
  }

  const detail =
    fiveYearSavingsVsLowest > 250
      ? `Matching today's lowest ${lowestRate.toFixed(2)}% saves ~${formatCad(fiveYearSavingsVsLowest).replace(".00", "")} over 5 years on ${formatShortPrincipal(principal)}.`
      : `Your quote is already within range of today's lowest advertised ${lowestRate.toFixed(2)}% special.`;

  const checkerHref = `/tools/renewal-offer-checker/?rate=${offeredRate.toFixed(2)}&type=${rateType}`;

  return {
    offeredRate,
    grade,
    tone,
    headline,
    detail,
    deltaVsMedianBps,
    fiveYearSavingsVsLowest,
    checkerHref,
  };
}

export function findLenderCompareHref(slugA: string, slugB: string): string | null {
  if (!slugA || !slugB || slugA === slugB) return null;
  const match = COMPARISONS.find(
    (item) =>
      item.kind === "lender" &&
      ((item.left.lenderSlug === slugA && item.right.lenderSlug === slugB) ||
        (item.left.lenderSlug === slugB && item.right.lenderSlug === slugA)),
  );
  return match ? compareHref(match.slug) : null;
}

export interface MarketPulseModel {
  nextDecisionIso: string;
  nextDecisionLabel: string;
  daysUntilDecision: number | null;
  includesMpr: boolean;
  bocPolicyRate: number;
  primeRate: number;
  bondYield5y: number;
  bondChange30dBps: number | null;
  bondPressureLabel: string;
  previewHref: string;
  driversHref: string;
}

export function buildMarketPulse(nowIso?: string): MarketPulseModel {
  const snap = buildMarketDriversSnapshot();
  const todayStr = (nowIso ?? new Date().toISOString()).slice(0, 10);
  const todayMs = new Date(`${todayStr}T00:00:00Z`).getTime();

  const next =
    bocAnnouncements.year2027.find((item) => item.date >= todayStr) ??
    bocAnnouncements.year2027[bocAnnouncements.year2027.length - 1];

  const nextMs = new Date(`${next.date}T00:00:00Z`).getTime();
  const daysUntilDecision =
    Number.isFinite(todayMs) && Number.isFinite(nextMs)
      ? Math.max(0, Math.round((nextMs - todayMs) / 86_400_000))
      : null;

  return {
    nextDecisionIso: next.date,
    nextDecisionLabel: formatLongDate(next.date),
    daysUntilDecision,
    includesMpr: next.monetaryPolicyReport,
    bocPolicyRate: snap.bocPolicyRate,
    primeRate: snap.primeRate,
    bondYield5y: snap.latestBond.yield,
    bondChange30dBps: snap.bondChange30dBps,
    bondPressureLabel: snap.fixedPressureSignal.label,
    previewHref: "/blog/bank-of-canada-january-2027-rate-decision-preview/",
    driversHref: "/mortgage-market-drivers/",
  };
}

export function computeReturningVisitDelta(
  stored: StoredVisitState | null,
  current: { nowIso: string; fixed5: number | null; variable5: number | null },
): ReturningVisitBanner | null {
  if (!stored || !stored.lastVisitedIso) return null;
  const prevMs = new Date(stored.lastVisitedIso).getTime();
  const nowMs = new Date(current.nowIso).getTime();
  if (!Number.isFinite(prevMs) || !Number.isFinite(nowMs)) return null;

  const daysSinceLastVisit = Math.floor((nowMs - prevMs) / 86_400_000);
  if (daysSinceLastVisit < 1) return null;

  const fixedDeltaBps =
    stored.lastFixed5 != null && current.fixed5 != null
      ? Math.round((current.fixed5 - stored.lastFixed5) * 100)
      : null;
  const variableDeltaBps =
    stored.lastVariable5 != null && current.variable5 != null
      ? Math.round((current.variable5 - stored.lastVariable5) * 100)
      : null;

  const lastVisitedLabel = formatLongDate(stored.lastVisitedIso.slice(0, 10));

  let fixedPhrase = "";
  if (current.fixed5 != null) {
    if (fixedDeltaBps == null || fixedDeltaBps === 0) {
      fixedPhrase = `Lowest 5-yr fixed is unchanged at ${current.fixed5.toFixed(2)}%`;
    } else if (fixedDeltaBps < 0) {
      fixedPhrase = `Lowest 5-yr fixed dropped ${Math.abs(fixedDeltaBps)} bps to ${current.fixed5.toFixed(2)}%`;
    } else {
      fixedPhrase = `Lowest 5-yr fixed rose +${fixedDeltaBps} bps to ${current.fixed5.toFixed(2)}%`;
    }
  }

  let variablePhrase = "";
  if (current.variable5 != null && variableDeltaBps != null && variableDeltaBps !== 0) {
    variablePhrase =
      variableDeltaBps < 0
        ? ` · 5-yr variable down ${Math.abs(variableDeltaBps)} bps (${current.variable5.toFixed(2)}%)`
        : ` · 5-yr variable up +${variableDeltaBps} bps (${current.variable5.toFixed(2)}%)`;
  }

  return {
    daysSinceLastVisit,
    lastVisitedLabel,
    fixedDeltaBps,
    variableDeltaBps,
    summary: `${fixedPhrase}${variablePhrase} since your ${lastVisitedLabel} visit.`,
  };
}
