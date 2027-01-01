/** 2027 Canadian housing price forecast scorecard. Figures follow the January 1, 2027 research brief. */

export const HOUSING_FORECAST_PATH = "/housing-market-forecast-2027/";
export const HOUSING_FORECAST_URL = `https://latestmortgagerates.ca${HOUSING_FORECAST_PATH}`;
export const HOUSING_FORECAST_PUBLISHED = "2027-01-01";
export const HOUSING_FORECAST_MODIFIED = "2027-01-01";

export const HOUSING_FORECAST_TITLE =
  "Will Canadian Home Prices Rise in 2027? Forecast Scorecard";
export const HOUSING_FORECAST_DESCRIPTION =
  "Nationally, Canadian home prices look more likely to edge up than fall in 2027, by about 1% to 2%. An eight-factor scorecard, city forecasts, and the January dates to watch.";

export type ScoreRating = "Mild up" | "Neutral" | "Mild down";

export interface ScoreFactor {
  id: string;
  name: string;
  rating: ScoreRating;
  why: string;
  keyNumber: string;
}

export const SCORECARD: ScoreFactor[] = [
  {
    id: "rates",
    name: "Interest rates and the Bank of Canada",
    rating: "Mild down",
    why: "The policy rate is 2.75% after hikes on October 28 and December 9, 2026. No Big Six forecast calls for a cut, and variable mortgage rates have already risen. Fixed rates have barely moved, so the drag on prices is mild.",
    keyNumber: "Policy rate 2.75%",
  },
  {
    id: "immigration",
    name: "Immigration and population",
    rating: "Neutral",
    why: "The IRCC 2027–2029 Immigration Levels Plan keeps permanent residents flat at 380,000 a year and cuts new temporary arrivals from 385,000 in 2026 to 370,000 a year. Population growth stays near flat, so this factor is not a boost.",
    keyNumber: "380,000 permanent residents; 370,000 new temporary arrivals",
  },
  {
    id: "policy",
    name: "Government policy",
    rating: "Mild up",
    why: "The first-time home buyers' GST/HST rebate can return up to $50,000 on a new or substantially renovated home. The foreign-buyer ban limits other demand, but the rebate is the larger near-term support for eligible buyers.",
    keyNumber: "GST/HST rebate up to $50,000",
  },
  {
    id: "regulation",
    name: "Mortgage regulation",
    rating: "Mild up",
    why: "The stress test still caps how much buyers can borrow. From February 1, 2027, the home-value limit for low-ratio mortgage insurance on Uninsured (20%+ down) loans rises from $1 million to $1.5 million for first-time buyers or new builds, with 30-year amortizations. That loosens access a little.",
    keyNumber: "Low-ratio limit $1.5 million from Feb 1, 2027",
  },
  {
    id: "supply",
    name: "Housing supply and starts",
    rating: "Mild up",
    why: "Housing starts are easing, which supports prices over time. Unsold and newly completed condos still weigh on Toronto and Vancouver, which is one reason condo forecasts are weaker than detached forecasts.",
    keyNumber: "Starts trend 246,550 in November 2026",
  },
  {
    id: "jobs",
    name: "Jobs, the economy and tariffs",
    rating: "Mild up",
    why: "Unemployment fell to 6.4% in November 2026 and employment rose by 24,000. Steady paycheques support buyers and keep most owners current. New U.S. tariffs are the main downside risk if layoffs spread.",
    keyNumber: "Unemployment 6.4% in November 2026",
  },
  {
    id: "renewals",
    name: "The 2027 renewal wave and thin equity",
    rating: "Mild down",
    why: "Bank of Canada researchers estimated that about 40% of outstanding mortgages, roughly 2.3 million loans, will have renewed by the end of 2027. Thin equity can force some sales, especially condos. Most renewers will not be forced to sell, so this is mild down.",
    keyNumber: "About 2.3 million loans renew by end of 2027",
  },
  {
    id: "affordability",
    name: "Affordability, rents and investor demand",
    rating: "Mild down",
    why: "RBC said owning became less affordable in the summer of 2026. CMHC said the purpose-built rental vacancy rate rose to 4.2% in 2026, the highest since 1997, and rent growth slowed. Weaker investor demand hits condos harder than detached homes.",
    keyNumber: "Rental vacancy 4.2% in 2026",
  },
];

export const SCORE_TALLY = {
  mildUp: SCORECARD.filter((factor) => factor.rating === "Mild up").length,
  neutral: SCORECARD.filter((factor) => factor.rating === "Neutral").length,
  mildDown: SCORECARD.filter((factor) => factor.rating === "Mild down").length,
};

export interface NationalForecast {
  institution: string;
  published: string;
  price: string;
  sales: string;
  measure: string;
  timing: "Before Oct 28 hike" | "After Oct 28 hike";
  sourceLabel: string;
  sourceUrl: string;
  note?: string;
}

export const NATIONAL_FORECASTS: NationalForecast[] = [
  {
    institution: "CMHC",
    published: "July 22, 2026",
    price: "+3.5%",
    sales: "+3.4%",
    measure: "Average price",
    timing: "Before Oct 28 hike",
    sourceLabel: "CMHC Housing Market Outlook, Summer 2026",
    sourceUrl: "https://www.cmhc-schl.gc.ca/observer/2026/summer-update-2026-housing-market-outlook",
    note: "Oldest of the eight. Published before both fall hikes.",
  },
  {
    institution: "RBC Economics",
    published: "September 1, 2026",
    price: "+0.8%",
    sales: "+6.7%",
    measure: "RPS benchmark",
    timing: "Before Oct 28 hike",
    sourceLabel: "RBC mid-year housing outlook",
    sourceUrl:
      "https://www.rbc.com/en/economics/canadian-analysis/canadian-housing/special-housing-reports/mid-year-outlook-for-canadas-housing-market-between-correction-and-recovery/",
  },
  {
    institution: "TD Economics",
    published: "September 29, 2026",
    price: "+1.7%",
    sales: "+4.7%",
    measure: "Average price",
    timing: "Before Oct 28 hike",
    sourceLabel: "TD Provincial Resale Market Outlook",
    sourceUrl: "https://economics.td.com/ca-provincial-housing-outlook",
    note: "TD's own page says sub-2% price growth. The +1.7% and +4.7% figures are reported in a secondary compilation. Canadian Mortgage Trends reports that TD has the MLS Home Price Index benchmark falling about 1%.",
  },
  {
    institution: "CREA",
    published: "October 16, 2026",
    price: "+1.2%",
    sales: "+4.4%",
    measure: "Average price",
    timing: "Before Oct 28 hike",
    sourceLabel: "CREA quarterly forecast",
    sourceUrl: "https://www.crea.ca/housing-market-stats/canadian-housing-market-stats/quarterly-forecasts/",
    note: "CREA said this forecast assumed limited action by the Bank over the next year. The Bank then hiked twice.",
  },
  {
    institution: "Desjardins",
    published: "November 16, 2026",
    price: "+1.9%",
    sales: "+2.0%",
    measure: "Average price",
    timing: "After Oct 28 hike",
    sourceLabel: "Desjardins Housing Outlook",
    sourceUrl: "https://www.desjardins.com/en/savings-investment/economic-studies/canada-housing-outlook-november-16-2026.html",
  },
  {
    institution: "Royal LePage",
    published: "December 9, 2026",
    price: "+2.0%",
    sales: "Not given",
    measure: "Aggregate price, Q4 to Q4",
    timing: "After Oct 28 hike",
    sourceLabel: "Royal LePage 2027 Market Survey Forecast",
    sourceUrl: "https://www.royallepage.ca/en/realestate/royal-lepage-2027-market-survey-forecast/",
  },
  {
    institution: "RE/MAX Canada",
    published: "December 10, 2026",
    price: "+1.1%",
    sales: "+1.0%",
    measure: "Average price",
    timing: "After Oct 28 hike",
    sourceLabel: "RE/MAX 2027 outlooks",
    sourceUrl: "https://blog.remax.ca/toronto-2027-housing-market-outlook/",
  },
  {
    institution: "BMO",
    published: "December 23, 2026",
    price: "+1.0%",
    sales: "−2.7%",
    measure: "MLS HPI benchmark",
    timing: "After Oct 28 hike",
    sourceLabel: "Canadian Mortgage Trends, December 29, 2026",
    sourceUrl: "https://www.canadianmortgagetrends.com/2026/12/housing-and-interest-rate-forecasts-for-2027/",
    note: "Reported by Canadian Mortgage Trends. BMO's own forecast page was not available when the research was compiled.",
  },
];

export interface CityForecast {
  city: string;
  royalLePage: string;
  remax: string;
  cmhc: string;
  condo: string;
  detached: string;
}

export const CITY_FORECASTS: CityForecast[] = [
  {
    city: "Toronto / GTA",
    royalLePage: "+2.0%",
    remax: "Flat",
    cmhc: "+2.9% (July)",
    condo: "−1.0%",
    detached: "+3.0%",
  },
  {
    city: "Vancouver",
    royalLePage: "+0.5%",
    remax: "−1.0%",
    cmhc: "+2.9% (July)",
    condo: "−1.0%",
    detached: "+1.0%",
  },
  {
    city: "Calgary",
    royalLePage: "+2.5%",
    remax: "+3.0%",
    cmhc: "−0.8% (July)",
    condo: "+1.0%",
    detached: "+3.0%",
  },
  {
    city: "Montreal",
    royalLePage: "+2.0%",
    remax: "Not given",
    cmhc: "+1.4% (July)",
    condo: "+0.5%",
    detached: "+3.0%",
  },
  {
    city: "Ottawa",
    royalLePage: "+2.0%",
    remax: "+0.3%",
    cmhc: "+2.5% (July)",
    condo: "+1.0%",
    detached: "+3.0%",
  },
  {
    city: "Edmonton",
    royalLePage: "+2.0%",
    remax: "+1.5%",
    cmhc: "Not given",
    condo: "+3.0%",
    detached: "+1.5%",
  },
  {
    city: "Winnipeg",
    royalLePage: "+3.0%",
    remax: "+2.5%",
    cmhc: "Not given",
    condo: "+0.5%",
    detached: "+3.5%",
  },
  {
    city: "Halifax",
    royalLePage: "+0.5%",
    remax: "+2.5%",
    cmhc: "Not given",
    condo: "−2.0%",
    detached: "+1.5%",
  },
  {
    city: "Quebec City",
    royalLePage: "+2.0%",
    remax: "Not given",
    cmhc: "Not given",
    condo: "+1.5%",
    detached: "+3.0%",
  },
  {
    city: "Regina",
    royalLePage: "+2.0%",
    remax: "Not given",
    cmhc: "Not given",
    condo: "+1.0%",
    detached: "+3.0%",
  },
];

export const HOUSING_FAQS = [
  {
    question: "Will Canadian home prices go up or down in 2027?",
    answer:
      "Nationally, prices are more likely to edge up than fall, by roughly 1% to 2%. The eight-factor scorecard ends with 4 mild up, 1 neutral and 3 mild down, a slight upward tilt. Vancouver, and condos in Toronto, Vancouver and Halifax, can still slip.",
  },
  {
    question: "Why is immigration rated neutral rather than a boost?",
    answer:
      "The IRCC 2027–2029 Immigration Levels Plan keeps permanent residents at 380,000 a year and cuts new temporary arrivals from 385,000 in 2026 to 370,000 a year. Population growth stays near flat, so immigration is no longer pushing prices up the way it did a few years ago, and it is not set up to push them sharply down in 2027.",
  },
  {
    question: "What are traders pricing for the January 27, 2027 Bank of Canada decision?",
    answer:
      "As of January 1, 2027, Kalshi priced a hold at 92%, a 25-basis-point hike at 7%, and a cut at under 1%. Polymarket priced no change at about 93% to 96% and a 25-basis-point increase at about 5% to 7%. CORRA overnight index swaps, via BlueGamma as of December 31, 2026, priced a hold at 91% and a hike at 9%. These are trader prices, not a forecast. The policy rate is 2.75%.",
  },
  {
    question: "Will condo prices fall even if the national average rises?",
    answer:
      "They can. Royal LePage expects national detached prices to rise 3.0% in 2027 and condo prices to rise 0.5%. It expects condo prices to fall 1% in the Greater Toronto Area and Greater Vancouver, and 2% in Halifax. Edmonton is the exception in that forecast, with condos up 3.0% and detached homes up 1.5%.",
  },
  {
    question: "How accurate were the 2026 housing forecasts?",
    answer:
      "Most were too optimistic, especially on sales. In January 2026, CREA forecast 494,512 sales and a 2.8% rise in the national average price. By October, CREA expected 444,530 sales and a 0.2% price rise. Royal LePage's December 2026 estimate put its national aggregate price about 2.3% below its December 2025 forecast. A 1% or 2% forecast is not a guarantee.",
  },
  {
    question: "What should buyers, sellers and renewers watch in January 2027?",
    answer:
      "Statistics Canada releases December CPI on January 18, 2027. CREA's December sales and price data are due January 19, 2027. The Bank of Canada decides on January 27, 2027, with a Monetary Policy Report. Waiting for a large national price drop is unlikely to pay off in 2027, while condo sellers in the big cities may need to price carefully.",
  },
];

export function housingFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOUSING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
