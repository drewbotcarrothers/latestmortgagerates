export interface DiscoveryLink {
  href: string;
  label: string;
}

/**
 * Pages Google had not indexed, or had only discovered, in the 28 days to
 * November 13, 2026. Linked from the guides index, lender index, rate tables,
 * the Big 5 guide, and related guides.
 */
export const DISCOVERY_LINKS: DiscoveryLink[] = [
  { href: "/guides/heloc-rates-canada/", label: "HELOC rates in Canada" },
  { href: "/lenders/nesto/", label: "nesto mortgage rates" },
  { href: "/lenders/cmls/", label: "CMLS mortgage rates" },
  { href: "/lenders/scotiabank/", label: "Scotiabank mortgage rates" },
  { href: "/lenders/simplii/", label: "Simplii mortgage rates" },
];

/**
 * Indexable pages that URL Inspection reported as "URL is unknown to Google",
 * "Discovered - currently not indexed", or "Crawled - currently not indexed"
 * on December 4, 2026. Each group is linked in prose from the homepage, the
 * guides index, the four rate tables, the tools index, the calculator pages,
 * the lender index, and the trust pages. Do not add noindexed URLs here.
 */
export const INDEXING_LINKS_DEC_2026 = {
  history: [
    { href: "/trends/", label: "daily rate trends chart" },
    { href: "/mortgage-rate-history/", label: "weekly mortgage rate history" },
  ],
  banks: [
    { href: "/lenders/rbc/", label: "RBC mortgage rates" },
    { href: "/lenders/cibc/", label: "CIBC mortgage rates" },
  ],
  calculators: [
    { href: "/tools/mortgage-penalty-calculator/", label: "mortgage penalty calculator" },
    { href: "/tools/mortgage-renewal-calculator/", label: "renewal calculator" },
    { href: "/tools/refinance-calculator/", label: "refinance calculator" },
    { href: "/tools/cmhc-insurance-calculator/", label: "CMHC insurance calculator" },
    { href: "/tools/affordability-calculator/", label: "affordability calculator" },
    { href: "/tools/rent-vs-buy-calculator/", label: "rent vs. buy calculator" },
  ],
  cities: [
    { href: "/cities/toronto/", label: "Toronto" },
    { href: "/cities/vancouver/", label: "Vancouver" },
    { href: "/cities/montreal/", label: "Montreal" },
    { href: "/cities/calgary/", label: "Calgary" },
    { href: "/cities/ottawa/", label: "Ottawa" },
    { href: "/cities/quebec-city/", label: "Quebec City" },
    { href: "/cities/surrey/", label: "Surrey" },
  ],
} satisfies Record<string, DiscoveryLink[]>;

export const INDEXING_LINK_HREFS: string[] = Object.values(INDEXING_LINKS_DEC_2026).flatMap((group) =>
  group.map((link) => link.href),
);
