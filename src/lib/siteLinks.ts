import { INSURED_SHORT_LABEL, UNINSURED_SHORT_LABEL } from "./mortgageTypeCopy";

export interface SiteLink {
  href: string;
  title: string;
  description: string;
  icon?: string;
}

/** Canonical calculator URLs (trailingSlash: always). */
export const TOOL_LINKS: SiteLink[] = [
  {
    href: "/tools/mortgage-calculator/",
    icon: "🧮",
    title: "Payment Calculator",
    description: "Calculate monthly payments",
  },
  {
    href: "/tools/affordability-calculator/",
    icon: "🏠",
    title: "Affordability Calculator",
    description: "How much can you afford?",
  },
  {
    href: "/tools/land-transfer-tax-calculator/",
    icon: "📋",
    title: "Land Transfer Tax",
    description: "Provincial & municipal taxes",
  },
  {
    href: "/tools/cmhc-insurance-calculator/",
    icon: "🛡️",
    title: "CMHC Calculator",
    description: "Insurance premiums",
  },
  {
    href: "/tools/closing-costs-calculator/",
    icon: "💰",
    title: "Closing Costs",
    description: "Total fees to close",
  },
  {
    href: "/tools/rent-vs-buy-calculator/",
    icon: "⚖️",
    title: "Rent vs Buy",
    description: "Which saves more?",
  },
  {
    href: "/tools/mortgage-penalty-calculator/",
    icon: "📉",
    title: "Penalty Calculator",
    description: "Break fee estimate",
  },
  {
    href: "/tools/mortgage-renewal-calculator/",
    icon: "🔄",
    title: "Renewal Calculator",
    description: "Compare renewal options",
  },
  {
    href: "/tools/renewal-offer-checker/",
    icon: "🎯",
    title: "Renewal Offer Checker",
    description: "Is the rate you were offered any good?",
  },
  {
    href: "/tools/refinance-calculator/",
    icon: "💡",
    title: "Refinance Calculator",
    description: "Break-even analysis",
  },
  {
    href: "/tools/stress-test-qualifier/",
    icon: "✅",
    title: "Stress Test",
    description: "Do you qualify?",
  },
  {
    href: "/tools/manulife-one-calculator/",
    icon: "🏦",
    title: "Manulife One Calculator",
    description: "All-in-one vs fixed mortgage",
  },
  {
    href: "/tools/renewal-payment-shock-calculator/",
    icon: "📈",
    title: "Renewal Payment Shock",
    description: "2026–2027 payment jump & loyalty tax",
  },
];

/** Product-type and provincial rate hubs that exist as real routes. */
export const RATE_HUBS: SiteLink[] = [
  {
    href: "/rates/5-year-fixed/",
    title: "5-Year Fixed Rates",
    description: "Today’s best locked-in 5-year rates",
  },
  {
    href: "/rates/3-year-fixed/",
    title: "3-Year Fixed Rates",
    description: "Short-term fixed stability with lower IRD risk",
  },
  {
    href: "/rates/variable/",
    title: "Variable Rates",
    description: "Prime-linked variable mortgage rates",
  },
  {
    href: "/rates/insured/",
    title: INSURED_SHORT_LABEL,
    description: "Under 20% down, with CMHC, Sagen, or Canada Guaranty insurance",
  },
  {
    href: "/rates/uninsured/",
    title: UNINSURED_SHORT_LABEL,
    description: "20% or more down, or a refinance, with no default-insurance premium",
  },
  {
    href: "/rates/renewal/",
    title: "Renewal Rates",
    description: "Benchmark and beat your lender’s renewal letter",
  },
  {
    href: "/rates/refinance/",
    title: "Refinance Rates",
    description: "Uninsured refinance rates up to 80% LTV",
  },
  {
    href: "/rates/ontario/",
    title: "Ontario Rates",
    description: "Live rates across Ontario banks, Meridian, and brokers",
  },
  {
    href: "/rates/bc/",
    title: "B.C. Rates",
    description: "Live rates across B.C. banks, Vancity, and Coast Capital",
  },
  {
    href: "/rates/alberta/",
    title: "Alberta Rates",
    description: "Live rates across Alberta banks, ATB Financial, and brokers",
  },
  {
    href: "/rates/quebec/",
    title: "Quebec Rates",
    description: "Live rates across Desjardins, National Bank, and Quebec lenders",
  },
];

export const TOOLS_INDEX_HREF = "/tools/";

/** Community-reported rate pages. Keep trailing slashes. */
export const COMMUNITY_LINKS: SiteLink[] = [
  {
    href: "/real-mortgage-rates/",
    title: "Real Mortgage Rates",
    description: "Median rates borrowers report versus posted rates",
  },
  {
    href: "/guides/negotiate-mortgage-rate/",
    title: "Negotiate Your Rate",
    description: "How far below posted people actually land",
  },
  {
    href: "/tools/renewal-offer-checker/",
    title: "Renewal Offer Checker",
    description: "Percentile of a rate you were offered",
  },
  {
    href: "/methodology/",
    title: "Rate Methodology",
    description: "How reported rates are compiled",
  },
];

export const COMPARE_INDEX_HREF = "/compare/";

/** Mid-funnel comparison guides. Keep in sync with src/content/comparisons.ts. */
export const COMPARE_PAGES: SiteLink[] = [
  {
    href: "/compare/fixed-vs-variable/",
    title: "Fixed vs Variable",
    description: "Payment certainty versus prime-linked rates",
  },
  {
    href: "/compare/insured-vs-uninsured/",
    title: "Insured vs Uninsured",
    description: "Under 20% down with default insurance, versus 20% or more down",
  },
  {
    href: "/compare/wealthsimple-vs-td/",
    title: "Wealthsimple vs TD",
    description: "Digital brokerage versus a Big 5 bank",
  },
  {
    href: "/compare/td-vs-rbc/",
    title: "TD vs RBC",
    description: "FlexLine versus Homeline, live 5-year rates",
  },
  {
    href: "/compare/nesto-vs-wealthsimple/",
    title: "nesto vs Wealthsimple",
    description: "Digital lender versus digital brokerage",
  },
  {
    href: "/compare/bmo-vs-cibc/",
    title: "BMO vs CIBC",
    description: "Smart Fixed versus Home Power Plan",
  },
  {
    href: "/compare/rbc-vs-scotiabank/",
    title: "RBC vs Scotiabank",
    description: "Homeline Plan versus Scotia STEP and broker access",
  },
  {
    href: "/compare/rbc-vs-bmo/",
    title: "RBC vs BMO",
    description: "Homeline Plan versus Homeowner ReadiLine and rate holds",
  },
  {
    href: "/compare/rbc-vs-cibc/",
    title: "RBC vs CIBC",
    description: "Homeline Plan versus Home Power Plan and cash-back promos",
  },
  {
    href: "/compare/td-vs-scotiabank/",
    title: "TD vs Scotiabank",
    description: "TD FlexLine versus Scotia STEP and variable mechanics",
  },
  {
    href: "/compare/td-vs-bmo/",
    title: "TD vs BMO",
    description: "TD FlexLine versus BMO Smart Fixed and 130-day rate holds",
  },
  {
    href: "/compare/td-vs-cibc/",
    title: "TD vs CIBC",
    description: "TD FlexLine versus CIBC Home Power Plan",
  },
  {
    href: "/compare/bmo-vs-scotiabank/",
    title: "BMO vs Scotiabank",
    description: "Homeowner ReadiLine versus Scotia STEP",
  },
  {
    href: "/compare/cibc-vs-scotiabank/",
    title: "CIBC vs Scotiabank",
    description: "Home Power Plan versus Scotia STEP",
  },
  {
    href: "/compare/wealthsimple-vs-rbc/",
    title: "Wealthsimple vs RBC",
    description: "Digital brokerage perks versus RBC Homeline Plan",
  },
  {
    href: "/compare/wealthsimple-vs-bmo/",
    title: "Wealthsimple vs BMO",
    description: "Online brokerage specials versus BMO branch rate holds",
  },
  {
    href: "/compare/nesto-vs-truenorth/",
    title: "nesto vs True North",
    description: "Direct online lender versus high-volume brokerage",
  },
  {
    href: "/compare/nesto-vs-butlermortgage/",
    title: "nesto vs Butler Mortgage",
    description: "Direct digital lender versus volume rate buy-down broker",
  },
  {
    href: "/compare/truenorth-vs-td/",
    title: "True North vs TD",
    description: "Brokered monoline specials versus TD FlexLine",
  },
  {
    href: "/compare/truenorth-vs-rbc/",
    title: "True North vs RBC",
    description: "THINK Financial and broker specials versus RBC Homeline",
  },
  {
    href: "/compare/vancity-vs-coastcapital/",
    title: "Vancity vs Coast Capital",
    description: "B.C. credit union mortgages compared side by side",
  },
  {
    href: "/compare/meridian-vs-td/",
    title: "Meridian vs TD",
    description: "Ontario credit union Flex Line versus TD FlexLine",
  },
  {
    href: "/compare/meridian-vs-rbc/",
    title: "Meridian vs RBC",
    description: "Ontario credit union specials versus RBC Homeline",
  },
  {
    href: "/compare/atb-vs-rbc/",
    title: "ATB Financial vs RBC",
    description: "Alberta local underwriting versus Big 5 portability",
  },
  {
    href: "/compare/firstnational-vs-td/",
    title: "First National vs TD",
    description: "Fair monoline IRD break penalties versus TD FlexLine",
  },
  {
    href: "/compare/rfa-vs-firstnational/",
    title: "RFA vs First National",
    description: "Two leading Canadian broker-channel lenders compared",
  },
  {
    href: "/compare/tangerine-vs-simplii/",
    title: "Tangerine vs Simplii",
    description: "Scotiabank versus CIBC no-fee digital bank mortgages",
  },
  {
    href: "/compare/manulife-vs-td/",
    title: "Manulife vs TD",
    description: "Manulife One all-in-one cash flow versus TD FlexLine",
  },
];

export function normalizePath(href: string): string {
  return href.replace(/\/$/, "");
}

export function filterCurrent(links: SiteLink[], currentHref?: string): SiteLink[] {
  if (!currentHref) return [...links];
  const current = normalizePath(currentHref);
  return links.filter((link) => normalizePath(link.href) !== current);
}
