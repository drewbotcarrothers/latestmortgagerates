export interface DataLink {
  href: string;
  title: string;
  description: string;
}

/** Hub links for the rate-data pages. Trailing slashes match the site. */
export const DATA_LINKS: DataLink[] = [
  {
    href: "/income-needed-to-buy-a-home-canada/",
    title: "Income needed to buy a home in Canada",
    description: "Live OSFI B-20 stress-test household income required across 15 major Canadian cities",
  },
  {
    href: "/mortgage-market-drivers/",
    title: "Canadian mortgage market drivers",
    description: "Live Bank of Canada overnight policy rate, 5-year GoC bond yield trend, and lender spreads",
  },
  {
    href: "/mortgage-renewal-wave-tracker/",
    title: "2026–2027 renewal wave & stress tracker",
    description: "Cohort-by-cohort renewal payment shock vs. relief using today's posted and negotiated rates",
  },
  {
    href: "/mortgage-rate-history/",
    title: "Canadian mortgage rate history (weekly)",
    description: "Weekly lowest 5-year rates, the Big Five posted median, and big-bank prime, with a CSV download",
  },
  {
    href: "/prime-rate/",
    title: "Prime rate in Canada today",
    description: "Big-bank prime, scraped lender primes, and the Bank of Canada policy rate",
  },
  {
    href: "/mortgage-break-costs/",
    title: "What breaking a 5-year fixed costs",
    description: "Posted-rate IRD illustration for the Big Five, from today's rate file",
  },
  {
    href: "/rate-changes/",
    title: "Mortgage rate-change tracker",
    description: "Dated log of published rate moves across the lenders in the rate file",
  },
  {
    href: "/blog/bond-yields-mortgage-rates-explained/",
    title: "Bond yield and 5-year fixed spread",
    description: "Lowest and Big Five median 5-year fixed versus the Canada 5-year bond",
  },
  {
    href: "/mortgage-rate-forecast-2027/",
    title: "Mortgage rate forecast 2027",
    description: "Published bank forecasts for the policy rate and 5-year yields",
  },
  {
    href: "/housing-market-forecast-2027/",
    title: "Housing price forecast 2027",
    description: "Scorecard of whether Canadian home prices are more likely to rise or fall in 2027",
  },
  {
    href: "/reports/discount-by-bank/",
    title: "Discount below posted, by bank",
    description: "Median points below each lender's own posted rate, when N is at least 10",
  },
  {
    href: "/real-mortgage-rates/",
    title: "Real mortgage rates",
    description: "Median rates self-reported by Canadian borrowers online, versus posted rates",
  },
  {
    href: "/blog/2026-canadian-mortgage-rates-year-in-review/",
    title: "2026 mortgage rates year in review",
    description: "Posted rates, Bank of Canada decisions, and rates self-reported by Canadian borrowers online",
  },
  {
    href: "/blog/below-the-line-mortgage-rate-report-december-2026/",
    title: "December 2026 rate report",
    description: "November 2026 rates self-reported by Canadian borrowers online, versus posted rates",
  },
  {
    href: "/blog/below-the-line-mortgage-rate-report-november-2026/",
    title: "November 2026 rate report",
    description: "October 2026 rates self-reported by Canadian borrowers online, versus posted rates",
  },
  {
    href: "/blog/below-the-line-mortgage-rate-report-october-2026/",
    title: "October 2026 rate report",
    description: "The earlier monthly report on reported rates versus posted rates",
  },
];

export const DATA_HUB = {
  href: "/rate-data/",
  title: "Rate data",
  description: "Weekly history, prime, break costs, rate changes, the bond spread, forecasts, and reported discounts",
};
