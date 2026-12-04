import { SITE_ORIGIN } from "./articleSchema";
import { communityRates } from "./communityRates";

export const MEASUREMENT_TECHNIQUE =
  "self-reported by Canadian borrowers online, plus a daily lender posted-rate scrape";

export interface DatasetSchemaInput {
  name: string;
  description: string;
  url: string;
  temporalCoverage: string;
  dateModified: string;
  variableMeasured: string[];
  /** Public download, when this dataset has a file. */
  distribution?: { contentUrl: string; encodingFormat?: string };
  keywords?: string[];
  measurementTechnique?: string;
  /** Plain-text citation shown on the page. */
  citation?: string;
}

/**
 * Dataset block for the citable rate-data pages and the bond-yield article.
 * Those pages emit this once from their Astro shells. Do not also render it
 * from a React view on the same URL.
 */
export function datasetJsonLd(input: DatasetSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: input.name,
    description: input.description,
    url: input.url,
    temporalCoverage: input.temporalCoverage,
    dateModified: input.dateModified,
    creator: [
      { "@type": "Person", name: "Andrew" },
      {
        "@type": "Organization",
        name: "Latest Mortgage Rates",
        url: "https://latestmortgagerates.ca",
      },
    ],
    variableMeasured: input.variableMeasured,
    ...(input.keywords ? { keywords: input.keywords } : {}),
    ...(input.measurementTechnique ? { measurementTechnique: input.measurementTechnique } : {}),
    ...(input.citation ? { citation: input.citation, license: `${SITE_ORIGIN}/terms/`, spatialCoverage: { "@type": "Place", name: "Canada" } } : {}),
    ...(input.distribution
      ? {
          distribution: {
            "@type": "DataDownload",
            encodingFormat: input.distribution.encodingFormat ?? "text/csv",
            contentUrl: input.distribution.contentUrl,
          },
          isAccessibleForFree: true,
        }
      : {}),
  };
}

/** Borrower-reported dataset. Used on /real-mortgage-rates/ and the monthly rate report, which do not call datasetJsonLd. */
export function communityDatasetJsonLd(input: { name: string; description: string; url: string }) {
  const window30 = communityRates.windows["30d"];
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: input.name,
    description: input.description,
    url: input.url,
    temporalCoverage: `${window30.from}/${window30.to}`,
    dateModified: communityRates.asOf,
    creator: {
      "@type": "Organization",
      name: "Latest Mortgage Rates Canada",
      url: `${SITE_ORIGIN}/`,
    },
    license: `${SITE_ORIGIN}/terms/`,
    isAccessibleForFree: true,
    variableMeasured: [
      "reported mortgage rate",
      "mortgage term",
      "fixed or variable",
      "insured status",
      "sample size (N)",
      "posted lender rate",
    ],
    measurementTechnique: MEASUREMENT_TECHNIQUE,
  };
}

export function realRatesDatasetJsonLd() {
  return communityDatasetJsonLd({
    name: "Real mortgage rates in Canada",
    description: `Median mortgage rates ${communityRates.attribution}, compared with posted rates from a daily lender scrape. As of ${communityRates.asOf}. ${communityRates.disclaimer}`,
    url: `${SITE_ORIGIN}/real-mortgage-rates/`,
  });
}

export function monthlyReportDatasetJsonLd(input: {
  slug: string;
  name: string;
  description: string;
  /** Data as-of date. Omit to use the live borrower-reported file. */
  dateModified?: string;
  /** ISO interval. Omit to use the live 30-day window. */
  temporalCoverage?: string;
}) {
  const dataset = communityDatasetJsonLd({
    name: input.name,
    description: input.description,
    url: `${SITE_ORIGIN}/blog/${input.slug}/`,
  });
  if (input.dateModified) dataset.dateModified = input.dateModified;
  if (input.temporalCoverage) dataset.temporalCoverage = input.temporalCoverage;
  return dataset;
}
