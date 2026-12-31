import { calculateRenewalShock, type RenewalShockResult } from "./renewalShockMath";

export interface RenewalCohortSpec {
  id: string;
  label: string;
  era: string;
  typicalExpiringRate: number;
  stressLevel: "High Shock" | "Moderate / Flat" | "Payment Relief";
  borrowerNote: string;
}

export const RENEWAL_COHORT_SPECS: RenewalCohortSpec[] = [
  {
    id: "2021-2022-fixed-5yr",
    label: "2021–Early 2022 5-Yr Fixed",
    era: "Pandemic ultra-low locks",
    typicalExpiringRate: 2.09,
    stressLevel: "High Shock",
    borrowerNote:
      "Faces the sharpest payment jump of Canada's renewal wave — and saves the most by rejecting initial posted renewal letters.",
  },
  {
    id: "late-2022-fixed-5yr",
    label: "Mid/Late 2022 5-Yr Fixed",
    era: "BoC hiking-cycle locks",
    typicalExpiringRate: 4.49,
    stressLevel: "Moderate / Flat",
    borrowerNote:
      "Roughly flat payments if you negotiate to the borrower median or switch lenders — but still gets hit if you auto-renew at posted.",
  },
  {
    id: "2023-2024-fixed-3yr",
    label: "2023–2024 3-Yr Fixed",
    era: "Peak-rate 3-year renewals",
    typicalExpiringRate: 5.49,
    stressLevel: "Payment Relief",
    borrowerNote:
      "Homeowners who took shorter 3-year fixed terms near the 2023–2024 peak typically see monthly payment relief when negotiating today.",
  },
  {
    id: "2021-2022-variable",
    label: "2021–2022 Variable / Trigger Cohort",
    era: "Static-payment variables resetting",
    typicalExpiringRate: 5.75,
    stressLevel: "Payment Relief",
    borrowerNote:
      "Many variable borrowers carried elevated effective rates and extended amortizations; renewal resets amortization and lets you re-shop spreads.",
  },
];

export interface CohortStressRow {
  spec: RenewalCohortSpec;
  shock: RenewalShockResult;
}

export function buildRenewalWaveCohorts(params: {
  balance: number;
  remainingAmortizationYears?: number;
  renewalTermYears?: number;
  postedRate: number;
  negotiatedRate: number;
  bestMarketRate: number;
}): CohortStressRow[] {
  const remainingAmortizationYears = params.remainingAmortizationYears ?? 20;
  const renewalTermYears = params.renewalTermYears ?? 5;

  return RENEWAL_COHORT_SPECS.map((spec) => ({
    spec,
    shock: calculateRenewalShock({
      remainingBalance: params.balance,
      oldRate: spec.typicalExpiringRate,
      remainingAmortizationYears,
      renewalTermYears,
      postedRate: params.postedRate,
      negotiatedMedianRate: params.negotiatedRate,
      bestMarketRate: params.bestMarketRate,
    }),
  }));
}
