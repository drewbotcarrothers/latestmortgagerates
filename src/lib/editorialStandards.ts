import { LENDER_COUNT, lenderCountLabel } from "./lenderCount";

export interface LicensedReviewer {
  name: string;
  credential: string;
  licenseNumber: string;
  province: string;
  profileUrl: string;
  sameAs?: string[];
}

/**
 * Optional licensed Canadian mortgage broker/advisor reviewer configuration.
 * Populate this object once a named licensed reviewer is onboarded; EditorialByline
 * and articleJsonLd automatically emit "Fact-checked by" badges and Schema.org
 * `reviewedBy` markup across all guides and articles without further code edits.
 */
export const LICENSED_REVIEWER: LicensedReviewer | null = null;

export const EDITORIAL_MASTHEAD_STATS = [
  {
    label: "Daily Lender Audit",
    value: `${lenderCountLabel} Lenders`,
    detail: `Automated 6 AM ET verification across ${LENDER_COUNT} Canadian banks, credit unions & monolines`,
  },
  {
    label: "Zero Pay-to-Rank",
    value: "100% Independent",
    detail: "Tables sort strictly lowest-rate-first; lenders cannot pay for rank or placement",
  },
  {
    label: "Primary Sources",
    value: "BoC · OSFI · CMHC · FCAC",
    detail: "Mortgage rules, stress-test math, and tax brackets verified against Canadian statutes",
  },
  {
    label: "Corrections SLA",
    value: "3 Business Days",
    detail: "Direct editorial review via contact@latestmortgagerates.ca",
  },
] as const;

export const AUTHOR_KNOWS_ABOUT = [
  "Canadian Mortgage Rates",
  "Bank of Canada Overnight Policy Rate",
  "OSFI B-20 Mortgage Stress Test",
  "CMHC Mortgage Default Insurance",
  "Canadian Mortgage Prepayment Penalties (IRD)",
  "Canadian Provincial Land Transfer Taxes",
] as const;

export const OFFICIAL_SAME_AS = [
  "https://www.youtube.com/@LatestMortgageRates",
] as const;
