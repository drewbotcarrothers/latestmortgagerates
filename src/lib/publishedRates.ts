import rawRates from "../../data/rates.json";
import { labelButlerRatesInsured, type LenderRate } from "./lenderOverview";

export interface PublishedRateRawData {
  section?: string;
  product?: string;
  term_text?: string;
  is_open?: boolean;
  prime_rate?: string | number | null;
  source?: string | null;
  last_verified?: string | null;
  [key: string]: unknown;
}

export type PublishedRate = LenderRate & {
  lender_name: string;
  lender_slug: string;
  scraped_at?: string;
  raw_data?: PublishedRateRawData | null;
};

/** Rates the site renders. Butler rows with no mortgage type are insured. */
export const publishedRates: PublishedRate[] = labelButlerRatesInsured(rawRates as PublishedRate[]);
