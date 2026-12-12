export type RateHubSlug =
  | "3-year-fixed"
  | "renewal"
  | "refinance"
  | "ontario"
  | "bc"
  | "alberta"
  | "quebec";

export interface RateHubFaqContext {
  bestInsuredRate: string;
  bestUninsuredRate: string;
  bestVariableRate: string;
  lenderCount: number;
}

export interface RateHubConfig {
  slug: RateHubSlug;
  mode: "product" | "province";
  title: string;
  description: string;
  keywords: string;
  breadcrumbLabel: string;
  h1: string;
  heroSubtitle: (lenderCount: number) => string;
  rateAnswerFocus: "hub" | "fixed" | "variable";
  filter: {
    termMonths?: number[];
    rateType?: "fixed" | "variable";
    mortgageType?: "insured" | "uninsured";
    excludeOpen?: boolean;
  };
  featuredLenderSlugs?: string[];
  regionalHeading?: string;
  regionalSubtitle?: string;
  tableHeading: string;
  ctaHeading: string;
  ctaBody: string;
  ctaLabel: string;
  ctaHref: string;
  sections: { heading: string; paragraphs: string[] }[];
  cityLinksHeading?: string;
  cityLinks?: { href: string; label: string }[];
  buildFaqs: (ctx: RateHubFaqContext) => { question: string; answer: string }[];
}

export const RATE_HUB_CONFIGS: Record<RateHubSlug, RateHubConfig> = {
  "3-year-fixed": {
    slug: "3-year-fixed",
    mode: "product",
    title: "3-Year Fixed Mortgage Rates Canada | Compare Today",
    description:
      "Compare today's lowest 3-year fixed mortgage rates in Canada across Big 6 banks, credit unions, and monolines. Insured (<20% down) and uninsured rates updated daily.",
    keywords:
      "3 year fixed mortgage rates Canada, best 3 year fixed mortgage rate, 3-year fixed rates Ontario, 3 year mortgage renewal rates Canada",
    breadcrumbLabel: "3-Year Fixed Rates",
    h1: "3-Year Fixed Mortgage Rates Canada",
    heroSubtitle: (n) =>
      `Compare live 3-year fixed rates from ${n} Canadian lenders — insured (<20% down) and uninsured (20%+ down), updated each morning.`,
    rateAnswerFocus: "fixed",
    filter: { termMonths: [36], rateType: "fixed" },
    tableHeading: "Current 3-Year Fixed Mortgage Rates",
    ctaHeading: "Comparing 3-year fixed vs 5-year fixed?",
    ctaBody:
      "Check how much a shorter term changes your monthly payment and see what Canadian borrowers report negotiating below posted rates.",
    ctaLabel: "Check Renewal Offer →",
    ctaHref: "/tools/renewal-offer-checker/",
    sections: [
      {
        heading: "Why Canadian borrowers choose a 3-year fixed mortgage",
        paragraphs: [
          "A 3-year fixed term has become Canada's middle-ground choice for buyers and renewers who want payment certainty without locking in for five full years. Your contract rate stays fixed for 36 months, protecting your budget from Bank of Canada prime moves while giving you an earlier renewal window than a 5-year fixed.",
          "Because 3-year fixed mortgages track 3-year Government of Canada bond yields rather than the Bank of Canada overnight target, lenders can reprice them in any week. Always compare insured (<20% down) quotes separately from uninsured (20%+ down or refinance) quotes — lenders price insured files lower because mortgage default insurance covers their credit risk.",
        ],
      },
      {
        heading: "Posted shelf rates vs. negotiated 3-year fixed offers",
        paragraphs: [
          "Big-bank posted 3-year fixed rates are significantly higher than the discounted rates qualified borrowers actually sign. Use our <a href=\"/real-mortgage-rates/\" class=\"text-teal-700 underline hover:text-teal-900\">real mortgage rates tracker</a> to see the median 3-year fixed rate Canadian borrowers report receiving online, then benchmark your bank's written offer in the <a href=\"/tools/renewal-offer-checker/\" class=\"text-teal-700 underline hover:text-teal-900\">renewal offer checker</a>.",
          "Before locking a 3-year fixed rate, compare the break penalty and prepayment privileges alongside the rate. A slightly lower restricted rate can cost more if you sell or refinance inside 36 months. Run the numbers in the <a href=\"/tools/mortgage-penalty-calculator/\" class=\"text-teal-700 underline hover:text-teal-900\">mortgage penalty calculator</a> and <a href=\"/tools/mortgage-calculator/\" class=\"text-teal-700 underline hover:text-teal-900\">mortgage payment calculator</a>.",
        ],
      },
    ],
    buildFaqs: (ctx) => [
      {
        question: "What is the lowest 3-year fixed mortgage rate in Canada today?",
        answer: `In today's daily scrape across ${ctx.lenderCount} lenders, the lowest insured (<20% down) 3-year fixed quote is ${ctx.bestInsuredRate} and the lowest uninsured (20%+ down) 3-year fixed quote is ${ctx.bestUninsuredRate}. Check the live table above for lender-by-lender details.`,
      },
      {
        question: "Is a 3-year fixed better than a 5-year fixed in Canada?",
        answer:
          "A 3-year fixed gives you an earlier renewal reset and generally exposes you to a smaller remaining-term IRD penalty if you sell in year two. A 5-year fixed offers longer payment certainty and is sometimes priced lower on insured specials. Compare both terms on our 5-year fixed hub and payment calculator.",
      },
      {
        question: "Do 3-year fixed mortgage rates follow the Bank of Canada overnight rate?",
        answer:
          "Not directly. Fixed mortgage rates follow Government of Canada bond yields of matching maturity (primarily 3-year and 5-year bonds), which price in future inflation and rate expectations ahead of Bank of Canada decisions.",
      },
      {
        question: "Can I negotiate a 3-year fixed renewal rate below posted?",
        answer:
          "Yes. Big-bank posted 3-year fixed rates are starting rack rates. Borrower-reported data on our Real Mortgage Rates page consistently shows negotiated 3-year fixed offers landing well below posted shelves. Get a competing quote in writing 120 days before maturity.",
      },
    ],
  },

  renewal: {
    slug: "renewal",
    mode: "product",
    title: "Mortgage Renewal Rates Canada | Compare & Benchmark",
    description:
      "Compare today's best Canadian mortgage renewal rates (3-year and 5-year fixed & variable) side by side with real borrower-reported renewal medians.",
    keywords:
      "mortgage renewal rates Canada, best mortgage renewal rates, mortgage renewal offers Canada, bank mortgage renewal negotiation",
    breadcrumbLabel: "Mortgage Renewal Rates",
    h1: "Mortgage Renewal Rates Canada",
    heroSubtitle: (n) =>
      `Compare current 3-year and 5-year fixed and variable rates from ${n} Canadian lenders before signing your bank's first renewal letter.`,
    rateAnswerFocus: "hub",
    filter: { termMonths: [36, 60] },
    tableHeading: "Current 3-Year & 5-Year Rates for Renewals",
    ctaHeading: "Already have a renewal offer in writing?",
    ctaBody:
      "Enter your lender's renewal rate to see its percentile against real rates self-reported by Canadian borrowers over the last 30 days.",
    ctaLabel: "Score My Renewal Offer →",
    ctaHref: "/tools/renewal-offer-checker/",
    sections: [
      {
        heading: "How mortgage renewal pricing actually works in Canada",
        paragraphs: [
          "Most Canadian lenders mail or display an initial renewal offer 90 to 120 days before maturity. That first letter rarely reflects the lowest rate the retention desk is authorized to approve. Borrowers who sign automatically often pay an avoidable spread over what new or switching clients negotiate.",
          "At renewal, your loan's original insurance status matters. If your mortgage was originally high-ratio insured (under 20% down at purchase) and you are doing a straight switch without adding funds or extending amortization, many lenders still price your switch on lower insured or insurable grids. If you are uninsured, compare conventional 20%+ down rows.",
        ],
      },
      {
        heading: "No stress test on straight uninsured switches",
        paragraphs: [
          "Under <a href=\"/guides/switching-mortgage-lenders-at-renewal/\" class=\"text-teal-700 underline hover:text-teal-900\">OSFI's straight-switch rules</a>, uninsured borrowers switching to a new federally regulated lender at renewal without increasing the balance or amortization no longer have to re-qualify at the federal stress-test rate. That gives renewers real leverage to shop competing lenders.",
          "Start 120 days out: gather two written competing quotes from the table above, calculate the exact 5-year dollar savings in the <a href=\"/tools/mortgage-renewal-calculator/\" class=\"text-teal-700 underline hover:text-teal-900\">mortgage renewal calculator</a>, and follow the step-by-step script in our <a href=\"/guides/negotiate-mortgage-rate/\" class=\"text-teal-700 underline hover:text-teal-900\">rate negotiation guide</a>.",
        ],
      },
    ],
    buildFaqs: (ctx) => [
      {
        question: "What are the best mortgage renewal rates in Canada today?",
        answer: `Across ${ctx.lenderCount} tracked Canadian lenders today, published 3- and 5-year insured/insurable rates start at ${ctx.bestInsuredRate} and uninsured rates start at ${ctx.bestUninsuredRate}, with variable quotes from ${ctx.bestVariableRate}. Use the Renewal Offer Checker to compare your bank's written offer against borrower-reported medians.`,
      },
      {
        question: "Should I accept my bank's first mortgage renewal offer?",
        answer:
          "Almost never without checking competing quotes first. Banks frequently mail conservative initial offers and reserve deeper retention discounts for borrowers who bring a competing written quote or speak with the retention team.",
      },
      {
        question: "Do I have to pass the stress test to switch lenders at renewal?",
        answer:
          "For a straight switch at maturity (same remaining balance and amortization), federally regulated lenders exempt both insured and uninsured borrowers from the OSFI minimum qualifying rate stress test. Adding funds or extending amortization is a refinance and still triggers the stress test.",
      },
      {
        question: "When should I start shopping for my mortgage renewal?",
        answer:
          "Start 120 days before your maturity date. That gives you time to lock a 90- to 120-day rate hold with a competing lender as insurance against bond yield spikes while you negotiate with your current bank.",
      },
    ],
  },

  refinance: {
    slug: "refinance",
    mode: "product",
    title: "Mortgage Refinance Rates Canada | Uninsured 20%+ Equity",
    description:
      "Compare today's lowest Canadian mortgage refinance rates across banks, credit unions, and monolines. All refinances are uninsured (up to 80% LTV) — updated daily.",
    keywords:
      "mortgage refinance rates Canada, best refinance mortgage rates, refinance rates Ontario, TD bank refinance rates, break mortgage refinance",
    breadcrumbLabel: "Mortgage Refinance Rates",
    h1: "Mortgage Refinance Rates Canada",
    heroSubtitle: (n) =>
      `Compare live uninsured refinance rates from ${n} Canadian lenders. Updated daily with break-even and penalty tools.`,
    rateAnswerFocus: "hub",
    filter: { mortgageType: "uninsured", excludeOpen: true },
    tableHeading: "Current Uninsured Rates Eligible for Refinancing",
    ctaHeading: "Does refinancing beat your break penalty?",
    ctaBody:
      "Model your interest savings net of IRD or 3-month interest penalties and legal discharge fees before breaking your current term.",
    ctaLabel: "Run Refinance Calculator →",
    ctaHref: "/tools/refinance-calculator/",
    sections: [
      {
        heading: "Why Canadian refinance rates sit on the uninsured grid",
        paragraphs: [
          "In Canada, mortgage refinances (borrowing up to 80% of your home's appraised value, consolidating debt, removing a co-signer, or extending amortization) cannot carry CMHC, Sagen, or Canada Guaranty default insurance. Every refinance is priced on a lender's <strong>uninsured (20%+ down / equity)</strong> rate sheet.",
          "That is why headline teaser rates advertised for high-ratio insured purchases do not apply to refinances. The table above filters exclusively to uninsured products so you are comparing realistic refinance pricing from Big 6 banks, credit unions, and monoline lenders.",
        ],
      },
      {
        heading: "Stress test, penalties, and break-even math",
        paragraphs: [
          "Unlike a straight switch at renewal, refinancing triggers full re-qualification under the federal <a href=\"/tools/stress-test-qualifier/\" class=\"text-teal-700 underline hover:text-teal-900\">mortgage stress test</a> (contract rate + 2% or 5.25%, whichever is higher), an appraisal, and legal/discharge fees.",
          "If you are refinancing mid-term rather than at maturity, your break penalty is the single largest hurdle. Closed fixed mortgages at Big 5 banks often charge a posted-rate IRD penalty that can dwarf a small rate reduction. Check our <a href=\"/mortgage-break-costs/\" class=\"text-teal-700 underline hover:text-teal-900\">Big-5 break cost comparison</a> and run your exact balance in the <a href=\"/tools/refinance-calculator/\" class=\"text-teal-700 underline hover:text-teal-900\">refinance calculator</a> before committing.",
        ],
      },
    ],
    buildFaqs: (ctx) => [
      {
        question: "What are the best mortgage refinance rates in Canada today?",
        answer: `In today's daily scrape across ${ctx.lenderCount} lenders, uninsured rates applicable to refinances start at ${ctx.bestUninsuredRate} (and uninsured variable quotes from ${ctx.bestVariableRate}). Because refinances are uninsured, compare conventional 20%+ equity rows rather than insured specials.`,
      },
      {
        question: "How much equity can I take out when refinancing in Canada?",
        answer:
          "Canadian lenders allow you to refinance up to 80% of your home's appraised value, minus your existing mortgage balance. You must keep at least 20% equity in the property.",
      },
      {
        question: "Are refinance mortgage rates higher than purchase or renewal rates?",
        answer:
          "Usually yes compared with insured (<20% down) purchase rates, because default insurance lowers the lender's risk on insured mortgages. Refinance rates typically match uninsured 20%+ down rates, though some lenders add a small spread for 30-year amortizations or rental properties.",
      },
      {
        question: "Should I refinance or get a HELOC?",
        answer:
          "If you are mid-term on a low fixed rate and face a steep IRD penalty, adding a HELOC or blending-and-extending can avoid breaking your main mortgage. Read our renewal vs. refinance vs. HELOC guide to compare all three options.",
      },
    ],
  },

  ontario: {
    slug: "ontario",
    mode: "province",
    title: "Ontario Mortgage Rates Today | Compare 24+ Lenders",
    description:
      "Compare today's lowest Ontario mortgage rates from Big 6 banks, Meridian, Alterna, Butler Mortgage, and monolines — plus Ontario & Toronto land transfer tax rules.",
    keywords:
      "Ontario mortgage rates, best mortgage rates Ontario, current mortgage rates Ontario, Toronto mortgage rates, Meridian mortgage rates",
    breadcrumbLabel: "Ontario Mortgage Rates",
    h1: "Ontario Mortgage Rates Today",
    heroSubtitle: (n) =>
      `Compare live fixed and variable mortgage rates available in Ontario across ${n} banks, Ontario credit unions, and brokerages. Updated daily.`,
    rateAnswerFocus: "hub",
    filter: { termMonths: [36, 60] },
    featuredLenderSlugs: ["meridian", "alterna", "butlermortgage", "truenorth", "nesto", "wealthsimple"],
    regionalHeading: "Featured Ontario Credit Unions & Digital Brokerages",
    regionalSubtitle:
      "Ontario borrowers have access to province-focused credit unions like Meridian and Alterna alongside national monolines and Big 6 banks.",
    tableHeading: "All 3-Year & 5-Year Mortgage Rates Available in Ontario",
    ctaHeading: "Buying in Ontario or Toronto? Price your cash to close",
    ctaBody:
      "Calculate Ontario provincial land transfer tax, City of Toronto MLTT, and up to $8,475 in combined first-time home buyer rebates.",
    ctaLabel: "Ontario Closing Costs Calculator →",
    ctaHref: "/tools/closing-costs-calculator/",
    sections: [
      {
        heading: "Ontario mortgage rate landscape & local lenders",
        paragraphs: [
          "Ontario is Canada's most competitive mortgage market, with full national bank coverage plus aggressive Ontario credit unions (<a href=\"/lenders/meridian/\" class=\"text-teal-700 underline hover:text-teal-900\">Meridian Credit Union</a>, <a href=\"/lenders/alterna/\" class=\"text-teal-700 underline hover:text-teal-900\">Alterna Bank</a>) and high-volume brokerages (<a href=\"/lenders/butlermortgage/\" class=\"text-teal-700 underline hover:text-teal-900\">Butler Mortgage</a>, <a href=\"/lenders/truenorth/\" class=\"text-teal-700 underline hover:text-teal-900\">True North Mortgage</a>, <a href=\"/lenders/nesto/\" class=\"text-teal-700 underline hover:text-teal-900\">nesto</a>).",
          "Because Meridian and other provincial credit unions are regulated by FSRA rather than federal OSFI rules, their uninsured underwriting and prepayment features can differ from Big 5 banks — while insured (<20% down) mortgages follow uniform national insurer rules.",
        ],
      },
      {
        heading: "Ontario land transfer tax, Toronto MLTT, and CMHC PST",
        paragraphs: [
          "Closing costs in Ontario require extra cash beyond your down payment. Ontario charges tiered provincial Land Transfer Tax (up to 2.5% above $2M), with a first-time buyer rebate up to <strong>$4,000</strong>. Buyers inside the City of Toronto also pay Municipal Land Transfer Tax (MLTT), with an additional first-time buyer rebate up to <strong>$4,475</strong> (up to $8,475 combined).",
          "Ontario also charges <strong>8% Provincial Sales Tax (PST)</strong> on mortgage default insurance premiums (CMHC, Sagen, Canada Guaranty). Unlike the insurance premium itself, the 8% PST cannot be rolled into your mortgage and must be paid in cash at closing. Run exact numbers in our <a href=\"/tools/land-transfer-tax-calculator/\" class=\"text-teal-700 underline hover:text-teal-900\">land transfer tax calculator</a>.",
        ],
      },
    ],
    cityLinksHeading: "Ontario City Mortgage Guides",
    cityLinks: [
      { href: "/cities/toronto/", label: "Toronto" },
      { href: "/cities/ottawa/", label: "Ottawa" },
      { href: "/cities/mississauga/", label: "Mississauga" },
      { href: "/cities/hamilton/", label: "Hamilton" },
      { href: "/cities/london/", label: "London" },
      { href: "/cities/kitchener/", label: "Kitchener" },
      { href: "/cities/brampton/", label: "Brampton" },
      { href: "/cities/oshawa/", label: "Oshawa" },
    ],
    buildFaqs: (ctx) => [
      {
        question: "What are the lowest mortgage rates in Ontario today?",
        answer: `In today's daily scrape across ${ctx.lenderCount} lenders available in Ontario, published insured (<20% down) rates start at ${ctx.bestInsuredRate}, uninsured (20%+ down) rates start at ${ctx.bestUninsuredRate}, and variable rates start at ${ctx.bestVariableRate}.`,
      },
      {
        question: "Are Ontario mortgage rates different from the rest of Canada?",
        answer:
          "Big 6 banks and national monolines generally publish the same national rates across Ontario, though high-volume Ontario brokerages and Ontario credit unions like Meridian frequently run province-specific specials.",
      },
      {
        question: "Do Ontario first-time home buyers pay land transfer tax?",
        answer:
          "Eligible first-time buyers receive up to a $4,000 refund on Ontario provincial LTT (fully covering homes up to ~$368,000), plus up to $4,475 on Toronto's municipal LTT if buying inside the City of Toronto.",
      },
      {
        question: "Is CMHC mortgage insurance taxed in Ontario?",
        answer:
          "Yes. Ontario charges 8% PST on mortgage default insurance premiums when your down payment is under 20%. That tax is due in cash on closing day and cannot be added to the mortgage principal.",
      },
    ],
  },

  bc: {
    slug: "bc",
    mode: "province",
    title: "BC Mortgage Rates Today | Compare 24+ Lenders",
    description:
      "Compare today's lowest British Columbia mortgage rates from Vancity, Coast Capital, Big 6 banks, and monolines — plus BC Property Transfer Tax exemptions.",
    keywords:
      "BC mortgage rates, British Columbia mortgage rates, best mortgage rates BC, Vancouver mortgage rates, Vancity mortgage rates, Coast Capital mortgage rates",
    breadcrumbLabel: "BC Mortgage Rates",
    h1: "BC Mortgage Rates Today",
    heroSubtitle: (n) =>
      `Compare live fixed and variable mortgage rates in British Columbia across ${n} banks, BC credit unions, and monolines. Updated daily.`,
    rateAnswerFocus: "hub",
    filter: { termMonths: [36, 60] },
    featuredLenderSlugs: ["vancity", "coastcapital", "truenorth", "nesto", "firstnational"],
    regionalHeading: "Featured B.C. Credit Unions & National Monolines",
    regionalSubtitle:
      "British Columbia borrowers can compare regional credit unions (Vancity and Coast Capital) directly beside Big 6 banks and monoline lenders.",
    tableHeading: "All 3-Year & 5-Year Mortgage Rates Available in B.C.",
    ctaHeading: "Buying in Vancouver, Victoria, or B.C.? Calculate PTT",
    ctaBody:
      "Check B.C. Property Transfer Tax brackets and the first-time home buyers' exemption (up to $8,000 through $835,000 FMV).",
    ctaLabel: "B.C. Closing Costs Calculator →",
    ctaHref: "/tools/closing-costs-calculator/",
    sections: [
      {
        heading: "British Columbia mortgage rates & B.C. credit unions",
        paragraphs: [
          "British Columbia has some of Canada's strongest credit union competition. Alongside Big 6 banks and monolines, B.C. buyers and renewers regularly shop <a href=\"/lenders/vancity/\" class=\"text-teal-700 underline hover:text-teal-900\">Vancity</a> and <a href=\"/lenders/coastcapital/\" class=\"text-teal-700 underline hover:text-teal-900\">Coast Capital Savings</a>, which frequently post competitive uninsured 5-year variable and fixed specials.",
          "Because average purchase prices in Greater Vancouver and Victoria frequently exceed $1,000,000, pay close attention to insured vs. uninsured eligibility: federal insured mortgages cover purchases under $1,500,000 with tiered minimum down payments, while properties at $1,500,000 or above require at least 20% down and use uninsured pricing.",
        ],
      },
      {
        heading: "B.C. Property Transfer Tax (PTT) & first-time buyer exemption",
        paragraphs: [
          "British Columbia levies Property Transfer Tax at 1% on the first $200,000, 2% from $200,000 to $2,000,000, 3% from $2,000,000 to $3,000,000, and 5% above $3,000,000. Unlike Ontario and Quebec, B.C. does <strong>not</strong> charge provincial sales tax on CMHC default insurance premiums.",
          "Under B.C.'s first-time home buyers' exemption (effective April 1, 2024), qualifying buyers pay $0 PTT up to $500,000, receive a full <strong>$8,000 exemption</strong> on fair market values from $500,000 through $835,000, and receive a partial phase-out between $835,000 and $860,000. Estimate your exact cash to close in our <a href=\"/tools/land-transfer-tax-calculator/\" class=\"text-teal-700 underline hover:text-teal-900\">B.C. PTT calculator</a>.",
        ],
      },
    ],
    cityLinksHeading: "B.C. City Mortgage Guides",
    cityLinks: [
      { href: "/cities/vancouver/", label: "Vancouver" },
      { href: "/cities/victoria/", label: "Victoria" },
      { href: "/cities/surrey/", label: "Surrey" },
    ],
    buildFaqs: (ctx) => [
      {
        question: "What are the best mortgage rates in BC today?",
        answer: `Across ${ctx.lenderCount} tracked lenders available in British Columbia today, insured (<20% down) rates start at ${ctx.bestInsuredRate}, uninsured (20%+ down) rates start at ${ctx.bestUninsuredRate}, and variable rates start at ${ctx.bestVariableRate}.`,
      },
      {
        question: "Do BC credit unions like Vancity have to follow the federal stress test?",
        answer:
          "Insured mortgages (<20% down) must follow federal insurer qualifying rules everywhere in Canada. On uninsured mortgages (20%+ down), provincially regulated B.C. credit unions such as Vancity set their own underwriting policies, while federally regulated Coast Capital follows OSFI rules.",
      },
      {
        question: "How much is the BC first-time home buyer PTT exemption?",
        answer:
          "For registrations on or after April 1, 2024, qualifying B.C. first-time buyers get full PTT exemption on the first $500,000 (up to $8,000 off) for homes up to $835,000, phasing out to $0 at $860,000.",
      },
      {
        question: "Does BC charge PST on CMHC mortgage insurance?",
        answer:
          "No. British Columbia does not apply PST to mortgage default insurance premiums (unlike Ontario, Quebec, and Saskatchewan).",
      },
    ],
  },

  alberta: {
    slug: "alberta",
    mode: "province",
    title: "Alberta Mortgage Rates Today | Compare 24+ Lenders",
    description:
      "Compare today's lowest Alberta mortgage rates from ATB Financial, Big 6 banks, and monolines — plus Alberta's zero land transfer tax & Land Titles fee rules.",
    keywords:
      "Alberta mortgage rates, best mortgage rates Alberta, Calgary mortgage rates, Edmonton mortgage rates, ATB mortgage rates",
    breadcrumbLabel: "Alberta Mortgage Rates",
    h1: "Alberta Mortgage Rates Today",
    heroSubtitle: (n) =>
      `Compare live fixed and variable mortgage rates in Alberta across ${n} lenders including ATB Financial, Big 6 banks, and monolines. Updated daily.`,
    rateAnswerFocus: "hub",
    filter: { termMonths: [36, 60] },
    featuredLenderSlugs: ["atb", "truenorth", "nesto", "firstnational", "wealthsimple"],
    regionalHeading: "Featured Alberta & National Lenders (ATB, Monolines & Digital)",
    regionalSubtitle:
      "Compare province-owned ATB Financial alongside national brokerages, monolines, and Canada's Big 6 banks.",
    tableHeading: "All 3-Year & 5-Year Mortgage Rates Available in Alberta",
    ctaHeading: "Buying in Calgary or Edmonton? Calculate Alberta closing costs",
    ctaBody:
      "Alberta has no provincial land transfer tax, but Land Titles charges registration fees on both the title transfer and the mortgage.",
    ctaLabel: "Alberta Closing Costs Calculator →",
    ctaHref: "/tools/closing-costs-calculator/",
    sections: [
      {
        heading: "Alberta mortgage rates & ATB Financial",
        paragraphs: [
          "Alberta borrowers have full access to Big 6 banks, national monoline lenders, and <a href=\"/lenders/atb/\" class=\"text-teal-700 underline hover:text-teal-900\">ATB Financial</a>, Alberta's provincially owned financial institution. ATB regularly publishes competitive uninsured 5-year fixed and variable rates alongside tailored Alberta mortgage products.",
          "Alberta is also one of the few provinces where non-recourse rules can apply to certain conventional (uninsured) mortgages under the Law of Property Act, while high-ratio insured mortgages remain full recourse nationwide. Always confirm terms with your Alberta real estate lawyer.",
        ],
      },
      {
        heading: "No provincial land transfer tax — Alberta Land Titles fees explained",
        paragraphs: [
          "Unlike Ontario and B.C., Alberta charges <strong>no provincial land transfer tax</strong> and no PST on CMHC mortgage insurance premiums. That dramatically lowers cash needed on closing day in Calgary, Edmonton, and across the province.",
          "Instead, Alberta Land Titles charges a registration fee (effective October 1, 2026: <strong>$50 plus $5 per $5,000</strong> or portion thereof) on the transfer of land and separately on the mortgage registration. Model your exact Alberta closing costs in our <a href=\"/tools/closing-costs-calculator/\" class=\"text-teal-700 underline hover:text-teal-900\">closing costs calculator</a>.",
        ],
      },
    ],
    cityLinksHeading: "Alberta City Mortgage Guides",
    cityLinks: [
      { href: "/cities/calgary/", label: "Calgary" },
      { href: "/cities/edmonton/", label: "Edmonton" },
    ],
    buildFaqs: (ctx) => [
      {
        question: "What are the lowest mortgage rates in Alberta today?",
        answer: `Across ${ctx.lenderCount} lenders available in Alberta today, published insured (<20% down) rates start at ${ctx.bestInsuredRate}, uninsured (20%+ down) rates start at ${ctx.bestUninsuredRate}, and variable rates start at ${ctx.bestVariableRate}.`,
      },
      {
        question: "Does Alberta have a land transfer tax?",
        answer:
          "No. Alberta does not charge a percentage-based land transfer tax. Buyers pay Alberta Land Titles registration fees ($50 + $5 per $5,000 on both title and mortgage registration as of October 2026) plus legal fees.",
      },
      {
        question: "Is ATB Financial regulated by OSFI for the mortgage stress test?",
        answer:
          "ATB Financial is owned by the Province of Alberta rather than federally regulated by OSFI. High-ratio insured mortgages (<20% down) still require the federal insurer stress test, while ATB sets its own qualifying policy on uninsured mortgages.",
      },
      {
        question: "Does Alberta charge sales tax on CMHC insurance?",
        answer:
          "No. Alberta has no provincial sales tax, so buyers putting less than 20% down do not pay PST on mortgage default insurance premiums.",
      },
    ],
  },

  quebec: {
    slug: "quebec",
    mode: "province",
    title: "Quebec Mortgage Rates Today | Compare 24+ Lenders",
    description:
      "Compare today's lowest Quebec mortgage rates from Desjardins, National Bank, nesto, and Big 6 banks — plus Montreal welcome tax & QST on CMHC insurance.",
    keywords:
      "Quebec mortgage rates, best mortgage rates Quebec, Montreal mortgage rates, Desjardins mortgage rates, National Bank mortgage rates",
    breadcrumbLabel: "Quebec Mortgage Rates",
    h1: "Quebec Mortgage Rates Today",
    heroSubtitle: (n) =>
      `Compare live fixed and variable mortgage rates in Quebec across ${n} lenders including Desjardins, National Bank, nesto, and Big 6 banks. Updated daily.`,
    rateAnswerFocus: "hub",
    filter: { termMonths: [36, 60] },
    featuredLenderSlugs: ["desjardins", "nationalbank", "nesto", "laurentian", "truenorth"],
    regionalHeading: "Featured Quebec Lenders (Desjardins, National Bank & nesto)",
    regionalSubtitle:
      "Compare Quebec's major home-province lenders and Montreal-based digital lender nesto against Canada's Big 5 banks.",
    tableHeading: "All 3-Year & 5-Year Mortgage Rates Available in Quebec",
    ctaHeading: "Buying in Montreal or Quebec? Price your Welcome Tax",
    ctaBody:
      "Calculate Quebec droits de mutation (welcome tax), Montreal's progressive brackets up to 4%, and 9% QST on CMHC insurance.",
    ctaLabel: "Quebec Closing Costs Calculator →",
    ctaHref: "/tools/closing-costs-calculator/",
    sections: [
      {
        heading: "Quebec mortgage market: Desjardins, National Bank & AMF rules",
        paragraphs: [
          "Quebec has a distinct mortgage lending ecosystem anchored by <a href=\"/lenders/desjardins/\" class=\"text-teal-700 underline hover:text-teal-900\">Desjardins</a>, <a href=\"/lenders/nationalbank/\" class=\"text-teal-700 underline hover:text-teal-900\">National Bank of Canada</a>, and Montreal-headquartered digital lender <a href=\"/lenders/nesto/\" class=\"text-teal-700 underline hover:text-teal-900\">nesto</a>, alongside the Big 5 banks and national monolines.",
          "Mortgage brokers in Quebec are regulated by the Autorité des marchés financiers (AMF), and real estate closings are completed by a Quebec notary rather than a real estate lawyer. Always compare both the contract rate and notary/discharge costs when switching lenders at renewal.",
        ],
      },
      {
        heading: "Welcome tax (droits de mutation) and 9% QST on CMHC premiums",
        paragraphs: [
          "Quebec municipalities charge transfer duties commonly called the <strong>welcome tax</strong> (<em>droits de mutation</em>). For 2026, the provincial baseline is 0.5% up to $62,900, 1.0% to $315,000, and 1.5% above $315,000 — while the City of Montreal applies higher progressive brackets starting above $552,300 up to 4.0% on high-value properties.",
          "In addition, Quebec applies <strong>9% retail sales tax</strong> to CMHC, Sagen, and Canada Guaranty mortgage default insurance premiums when your down payment is under 20%. That 9% tax cannot be financed into the mortgage and must be paid in cash at the notary. Run exact estimates in our <a href=\"/tools/land-transfer-tax-calculator/\" class=\"text-teal-700 underline hover:text-teal-900\">Quebec welcome tax calculator</a>.",
        ],
      },
    ],
    cityLinksHeading: "Quebec City Mortgage Guides",
    cityLinks: [
      { href: "/cities/montreal/", label: "Montreal" },
      { href: "/cities/quebec-city/", label: "Quebec City" },
    ],
    buildFaqs: (ctx) => [
      {
        question: "What are the lowest mortgage rates in Quebec today?",
        answer: `In today's daily scrape across ${ctx.lenderCount} lenders available in Quebec, insured (<20% down) rates start at ${ctx.bestInsuredRate}, uninsured (20%+ down) rates start at ${ctx.bestUninsuredRate}, and variable rates start at ${ctx.bestVariableRate}.`,
      },
      {
        question: "Is CMHC mortgage insurance taxed in Quebec?",
        answer:
          "Yes. Quebec levies a 9% retail sales tax on mortgage default insurance premiums for down payments under 20%. That tax must be paid in cash on closing day and cannot be added to your mortgage.",
      },
      {
        question: "How is Montreal's welcome tax different from the rest of Quebec?",
        answer:
          "Montreal matches Quebec's baseline brackets up to $552,300, then adds higher brackets of 2.0%, 2.5%, 3.5%, and 4.0% on higher-value residential properties.",
      },
      {
        question: "Do I need a notary to switch mortgage lenders in Quebec?",
        answer:
          "Yes. In Quebec, mortgage registrations and lender switches are executed through a notary. Ask any new lender whether they cover notary and discharge fees as part of a renewal switch promotion.",
      },
    ],
  },
};
