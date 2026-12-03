/**
 * Latest Mortgage Rates videos that sit on the page they explain.
 * One video per page. Weekly rate and news videos are left out because their
 * numbers go stale. Metadata matches the public upload on the channel
 * https://www.youtube.com/@LatestMortgageRates (read 2026-12-03).
 */
export interface PageVideoEntry {
  videoId: string;
  /** Site path the video is embedded on. */
  path: string;
  /** YouTube title, used for VideoObject name and the player label. */
  name: string;
  /** ISO date the video was published on YouTube. */
  uploadDate: string;
  heading: string;
  caption: string;
  /** VideoObject description. Defaults to the caption. */
  description?: string;
}

export const PAGE_VIDEOS = {
  renewalOfferChecker: {
    videoId: "anZgA1p9wNA",
    path: "/tools/renewal-offer-checker/",
    name: "Is Your Mortgage Renewal Offer Any Good? Check It in 30 Seconds",
    uploadDate: "2026-10-22",
    heading: "Watch: check a renewal offer in 30 seconds",
    caption:
      "See the renewal offer checker rank an offered rate against rates self-reported by Canadian borrowers online and against the bank's posted rate.",
    description:
      "Got a renewal letter from your bank? The free renewal offer checker ranks your offered rate against rates self-reported by Canadian borrowers online and against your bank's posted rate.",
  },
  negotiateRate: {
    videoId: "DxZwk-QX6bQ",
    path: "/guides/negotiate-mortgage-rate/",
    name: "How to Negotiate Your Mortgage Rate in Canada (5 Steps)",
    uploadDate: "2026-10-29",
    heading: "Watch: how to negotiate your mortgage rate in 5 steps",
    caption:
      "A short walk-through of negotiating a better rate at purchase or renewal, using the discount table and the renewal offer checker on this site.",
    description:
      "Big-bank posted rates are a shelf price. Here's how to negotiate a better mortgage rate at purchase or renewal, with the discount table and the free renewal offer checker on latestmortgagerates.ca.",
  },
  stressTest: {
    videoId: "PkGQnRD711k",
    path: "/tools/stress-test-qualifier/",
    name: "Can You Pass OSFI's Stress Test at $600K?",
    uploadDate: "2026-11-12",
    heading: "Watch: can you pass the stress test on a $600K mortgage?",
    caption:
      "A worked example of how the mortgage stress test works: you qualify at a higher rate than the one you will pay.",
    description:
      "In Canada you usually have to qualify at a higher rate than the one you'll pay. Here's how the mortgage stress test works, with a worked example for a $600K mortgage under OSFI's rules.",
  },
  breakPenalty: {
    videoId: "vB4o0Wb-0HY",
    path: "/tools/mortgage-penalty-calculator/",
    name: "What Breaking a $600K Mortgage Really Costs",
    uploadDate: "2026-11-26",
    heading: "Watch: what breaking a $600K mortgage really costs",
    caption:
      "How Canadian prepayment penalties work: three months' interest versus the interest rate differential (IRD), with a worked example.",
    description:
      "Breaking a fixed-rate mortgage early can cost thousands. Here's how Canadian prepayment penalties work: three months' interest versus the interest rate differential (IRD), with a worked example on a $600K fixed mortgage.",
  },
  realRates: {
    videoId: "t-Ukya9dzPc",
    path: "/real-mortgage-rates/",
    name: "Posted vs Real Mortgage Rates: What Canadians Actually Pay (Oct 4, 2026)",
    uploadDate: "2026-10-15",
    heading: "Watch: posted vs real mortgage rates",
    caption:
      "Why the posted rate is a shelf price, and how to read rates self-reported by Canadian borrowers. The figures quoted in the video are from October 2026. The tables on this page are the current file.",
    description:
      "The posted rate is a shelf price. This video explains how posted rates differ from the rates Canadian borrowers say they actually got, using rates self-reported by borrowers online, and how to read them with care.",
  },
  fixedVsVariable: {
    videoId: "TeBGw_ienjw",
    path: "/compare/fixed-vs-variable/",
    name: "Fixed vs Variable on a $600K Mortgage",
    uploadDate: "2026-11-05",
    heading: "Watch: fixed vs variable on a $600K mortgage",
    caption:
      "How each type works and how to choose, with a worked $600K example. The rates in the video were current on Nov 5, 2026. The comparison on this page is live.",
    description:
      "Fixed or variable? Here's how each works and how to choose, with a worked example on a $600K mortgage using fixed and variable rates from Canadian lenders.",
  },
  insuredVsUninsured: {
    videoId: "MqyH48sXV80",
    path: "/compare/insured-vs-uninsured/",
    name: "Why CMHC-Insured Mortgages Get Lower Rates",
    uploadDate: "2026-11-19",
    heading: "Watch: why Insured (<20% down) mortgages often get lower rates",
    caption:
      "Why an Insured (<20% down) rate can be lower than an Uninsured (20%+ down) rate, with a worked $600K example. The rates in the video were current on Nov 19, 2026. The comparison on this page is live.",
    description:
      "Why is an Insured (<20% down) mortgage rate often lower, even with less money down? A worked example of CMHC-insured and Uninsured (20%+ down) rates on a $600K mortgage at Canadian lenders.",
  },
} as const satisfies Record<string, PageVideoEntry>;

export type PageVideoKey = keyof typeof PAGE_VIDEOS;

/** Video for a /compare/<slug>/ page, if there is one. */
export function compareVideo(slug: string): PageVideoEntry | undefined {
  return Object.values<PageVideoEntry>(PAGE_VIDEOS).find((v) => v.path === `/compare/${slug}/`);
}
