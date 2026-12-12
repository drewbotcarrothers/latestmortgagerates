import type {
  CompareFaq,
  CompareFaqContext,
  CompareFramework,
  CompareSide,
  ComparisonPage,
  FaqRatePick,
} from "./comparisons";

function fmtRate(pick: FaqRatePick | null | undefined): string {
  if (!pick || typeof pick.rate !== "number") return "not currently listed in our daily feed";
  return `${pick.rate.toFixed(2)}% (${pick.lender_name})`;
}

interface LenderProfile {
  slug: string;
  name: string;
  shortName: string;
  href: string;
  channel: string;
  helocProduct: string;
  penaltyStyle: string;
  footprint: string;
  summary: string;
  whenToChoose: string[];
  pros: string[];
  cons: string[];
}

const PROFILES: Record<string, LenderProfile> = {
  rbc: {
    slug: "rbc",
    name: "RBC Royal Bank",
    shortName: "RBC",
    href: "/lenders/rbc/",
    channel: "Big 6 bank (direct-only; does not fund through external mortgage brokers)",
    helocProduct: "RBC Homeline Plan (readvanceable mortgage + credit line)",
    penaltyStyle: "Big-bank posted-rate IRD on closed fixed mortgages",
    footprint: "Nationwide across all Canadian provinces",
    summary:
      "Canada's largest mortgage lender, offering the RBC Homeline Plan, Double-Up payment options, and direct branch or mobile specialist quotes.",
    whenToChoose: [
      "You want the RBC Homeline Plan to combine a mortgage and readvanceable HELOC under one registration",
      "You value RBC's Double-Up payment privilege and annual lump-sum flexibility",
      "RBC's written special matches or beats competing quotes on your exact insured or uninsured label",
      "You prefer dealing directly with a bank specialist rather than through an external broker channel",
    ],
    pros: [
      "RBC Homeline Plan supports multiple fixed and variable segments alongside a credit line",
      "Double-Up payment option lets borrowers accelerate principal payoff each payment cycle",
      "Rate-hold windows and nationwide branch + mobile mortgage specialist coverage",
      "Strong existing-client retention offers when you bring a competing written quote",
    ],
    cons: [
      "Does not participate in the independent mortgage broker channel",
      "Posted-rate IRD calculation can make breaking a closed fixed term expensive",
      "Online posted rates are rarely the real floor — negotiation is usually required",
    ],
  },
  td: {
    slug: "td",
    name: "TD Canada Trust",
    shortName: "TD",
    href: "/lenders/td/",
    channel: "Big 6 bank (available both direct in-branch and through select mortgage brokers)",
    helocProduct: "TD Home Equity FlexLine (readvanceable mortgage + revolving HELOC)",
    penaltyStyle: "Big-bank posted-rate IRD on closed fixed mortgages; collateral charge standard",
    footprint: "Nationwide across Canada",
    summary:
      "Big 6 bank known for the TD Home Equity FlexLine, extended branch hours, static-payment variable mortgages, and broker-channel reach.",
    whenToChoose: [
      "You want a TD Home Equity FlexLine with revolving and fixed-portion flexibility",
      "You prefer a static-payment variable mortgage where monthly cash flow stays fixed unless you hit the trigger rate",
      "You want both branch access and the option to source TD through an independent mortgage broker",
      "TD's live 5-year or 3-year special beats the competing lender on the same insurance label",
    ],
    pros: [
      "TD FlexLine lets borrowers mix revolving HELOC balances and term segments",
      "Variable mortgages keep monthly payments steady when prime shifts (subject to trigger rate)",
      "Accessible through both TD branches and accredited Canadian mortgage brokers",
      "Extended branch and phone hours for borrowers who prefer in-person service",
    ],
    cons: [
      "Standard collateral charge registration can add legal steps if you switch lenders at renewal",
      "Closed fixed break penalties use Big 6 posted-rate IRD math",
      "Initial posted and online special quotes still require written negotiation",
    ],
  },
  scotiabank: {
    slug: "scotiabank",
    name: "Scotiabank",
    shortName: "Scotiabank",
    href: "/lenders/scotiabank/",
    channel: "Big 6 bank (direct branch/advisor channel plus strong independent broker presence)",
    helocProduct: "Scotia Total Equity Plan (STEP) multi-product collateral mortgage",
    penaltyStyle: "Big-bank posted-rate IRD on closed fixed terms; adjustable-payment variable",
    footprint: "Nationwide across Canada",
    summary:
      "Big 6 bank recognized for the Scotia Total Equity Plan (STEP), adjustable-payment variable mortgages, and a broad broker channel.",
    whenToChoose: [
      "You want Scotia Total Equity Plan (STEP) to split your borrowing across up to three mortgage terms plus a line of credit",
      "You prefer an adjustable-payment variable mortgage that avoids negative amortization when prime rises",
      "You are working with an independent broker who can price Scotiabank alongside monoline lenders",
      "Scotiabank's written special beats the rival bank on your exact term and down-payment tier",
    ],
    pros: [
      "STEP is one of Canada's most flexible readvanceable mortgage-and-HELOC structures",
      "Adjustable-payment variable keeps your amortization schedule intact when prime moves",
      "Widely available through both Scotiabank advisors and independent mortgage brokers",
      "Match-a-Payment and annual prepayment options help trim interest over the term",
    ],
    cons: [
      "STEP uses a collateral charge, which can require legal fees if you transfer out at renewal",
      "Closed fixed mortgages carry standard Big 6 posted-rate IRD break risk",
      "Adjustable variable payments rise immediately whenever Bank of Canada hikes prime",
    ],
  },
  bmo: {
    slug: "bmo",
    name: "BMO Bank of Montreal",
    shortName: "BMO",
    href: "/lenders/bmo/",
    channel: "Big 6 bank (direct branch and mortgage specialist channel)",
    helocProduct: "BMO Homeowner ReadiLine (combined mortgage + readvanceable line of credit)",
    penaltyStyle: "Big-bank posted-rate IRD on closed fixed terms",
    footprint: "Nationwide across Canada",
    summary:
      "Big 6 bank offering Smart Fixed mortgages, generous annual lump-sum prepayment limits, a 130-day rate guarantee, and the Homeowner ReadiLine.",
    whenToChoose: [
      "You want one of the longest standard rate holds among Big 6 banks while house-hunting",
      "You plan to use BMO's annual lump-sum and payment-increase prepayment privileges aggressively",
      "You want the BMO Homeowner ReadiLine to unlock equity as you pay down principal",
      "BMO's written special rate beats competing banks on your insured or uninsured tier",
    ],
    pros: [
      "Longer standard rate-hold window helps buyers lock protection during extended closings",
      "Competitive annual prepayment privileges on standard closed fixed products",
      "BMO Homeowner ReadiLine pairs a standard mortgage with a readvanceable credit line",
      "Full nationwide branch network and online pre-approval experience",
    ],
    cons: [
      "Smart Fixed restrictive options can have tighter portability or prepayment rules — read the commitment",
      "Big-bank posted-rate IRD applies if you break a closed fixed term early",
      "Online posted sheets rarely match negotiated branch specials",
    ],
  },
  cibc: {
    slug: "cibc",
    name: "CIBC",
    shortName: "CIBC",
    href: "/lenders/cibc/",
    channel: "Big 6 bank (direct mortgage advisor and branch channel)",
    helocProduct: "CIBC Home Power Plan (readvanceable mortgage + HELOC)",
    penaltyStyle: "Big-bank posted-rate IRD on closed fixed terms",
    footprint: "Nationwide across Canada",
    summary:
      "Big 6 bank featuring the CIBC Home Power Plan, cash-back promos on eligible mortgages, newcomer programs, and full fixed/variable menus.",
    whenToChoose: [
      "You want the CIBC Home Power Plan to automatically grow your available credit limit as principal is repaid",
      "You qualify for a CIBC newcomer-to-Canada or relationship cash-back offer that lowers total 5-year cost",
      "You want direct access to a CIBC mobile mortgage advisor and branch network",
      "CIBC's written special beats rival quotes on the same term and insurance status",
    ],
    pros: [
      "CIBC Home Power Plan combines amortized mortgage segments with a revolving HELOC",
      "Publishes both insured and uninsured 5-year specials transparently in our daily feed",
      "Periodic cash-back promotions can offset closing costs on new purchases and switches",
      "Convertible and variable options available alongside standard fixed terms",
    ],
    cons: [
      "Cash-back mortgages carry pro-rated clawback provisions if you break or switch early",
      "Big-bank posted-rate IRD can produce steep penalties on closed fixed terms",
      "Combined Home Power Plan collateral registration adds switching friction at renewal",
    ],
  },
  wealthsimple: {
    slug: "wealthsimple",
    name: "Wealthsimple Mortgage",
    shortName: "Wealthsimple",
    href: "/lenders/wealthsimple/",
    channel: "Digital mortgage brokerage (Wealthsimple Mortgage Services Inc., powered by partner lenders)",
    helocProduct: "Partner-lender dependent (no proprietary branch HELOC)",
    penaltyStyle: "Depends on the underlying funding partner (often monoline discounted-rate IRD)",
    footprint: "Most Canadian provinces (excludes Quebec and territories)",
    summary:
      "Digital mortgage brokerage partnering with funding lenders to deliver sharp online rates and Wealthsimple client perks without branch visits.",
    whenToChoose: [
      "You already invest or bank with Wealthsimple and want streamlined online underwriting plus client perks",
      "You have a straightforward salaried insured or insurable file and do not need a bank HELOC bundle",
      "You want to compare digital brokerage quotes against traditional bank specials before negotiating",
      "You live outside Quebec and prefer a fully digital application over branch meetings",
    ],
    pros: [
      "Sharp online insured specials backed by established Canadian partner lenders",
      "Fully digital document upload and transparent rate display",
      "Potential Wealthsimple tier perks or cash-back incentives on eligible mortgages",
      "Partner monoline funding often uses fairer IRD penalty math than Big 6 posted rates",
    ],
    cons: [
      "Brokerage model — Wealthsimple does not set its own prime rate or hold the mortgage on its own balance sheet",
      "Not available in Quebec and limited for complex self-employed or multi-segment HELOC needs",
      "Public uninsured rate coverage can be narrower than full-menu banks",
    ],
  },
  nesto: {
    slug: "nesto",
    name: "nesto",
    shortName: "nesto",
    href: "/lenders/nesto/",
    channel: "Direct digital mortgage lender (originates and funds mortgages online)",
    helocProduct: "Standard conventional & insured mortgages (no standalone Big-6 style branch HELOC)",
    penaltyStyle: "Monoline / direct-lender IRD structure (verify standard vs low-rate restricted terms)",
    footprint: "Broad Canadian coverage including Quebec (confirm product eligibility per province)",
    summary:
      "Direct online mortgage lender known for transparent lowest-rate pricing, salaried non-commissioned advisors, and digital rate holds.",
    whenToChoose: [
      "You want an aggressive online fixed or variable rate without haggling with a branch specialist",
      "You value salaried mortgage advisors and a fast digital pre-approval workflow",
      "You live in Quebec or another province where nesto funds directly and want transparent pricing",
      "You are comparing clean purchase or switch files where rate is the primary driver",
    ],
    pros: [
      "Direct online lender with consistently sharp insured and uninsured specials",
      "Salaried advisors reduce commission-driven upselling",
      "Fast online pre-approval and transparent rate-hold process",
      "Strong digital option across both English Canada and Quebec",
    ],
    cons: [
      "No physical branch network for borrowers who prefer face-to-face banking",
      "Lowest promotional rates may include bona-fide sale or restricted prepayment clauses — check fine print",
      "Not built for complex multi-segment readvanceable HELOC portfolios",
    ],
  },
  truenorth: {
    slug: "truenorth",
    name: "True North Mortgage",
    shortName: "True North",
    href: "/lenders/truenorth/",
    channel: "High-volume national mortgage brokerage + in-house lender (THINK Financial)",
    helocProduct: "Brokered partner HELOCs or THINK Financial standard mortgages",
    penaltyStyle: "Varies by funding lender (THINK Financial and partner monolines typically avoid Big 6 posted IRD)",
    footprint: "Nationwide with storefronts in major cities plus online/phone brokerage",
    summary:
      "High-volume Canadian brokerage and THINK Financial originator offering discounted broker rates, salaried advisors, and storefront or online service.",
    whenToChoose: [
      "You want a high-volume broker that buys down rates across multiple lenders plus its own THINK Financial line",
      "You want access to both ultra-low insured specials and competitive uninsured conventional rates",
      "You appreciate salaried mortgage specialists available online, by phone, or in urban storefronts",
      "You want one application to shop several lenders without walking into multiple bank branches",
    ],
    pros: [
      "Consistently posts some of Canada's sharpest insured and uninsured specials",
      "Can place your file with THINK Financial or external bank/monoline partners",
      "Salaried advisors and a Rate Relief / rate-matching focus for rate-sensitive borrowers",
      "Strong track record on switches, renewals, and first-time homebuyer purchases",
    ],
    cons: [
      "Sharpest teaser rates can come with restricted prepayment or bona-fide sale clauses — always compare the full-feature option",
      "Servicing and online banking live with the funding lender, not a single all-in-one bank app",
      "Not a full-service retail bank for everyday chequing or branch HELOC bundles",
    ],
  },
  butlermortgage: {
    slug: "butlermortgage",
    name: "Butler Mortgage",
    shortName: "Butler Mortgage",
    href: "/lenders/butlermortgage/",
    channel: "High-volume Canadian mortgage brokerage (multi-lender access across banks and monolines)",
    helocProduct: "Brokered through partner banks and lenders",
    penaltyStyle: "Depends on the selected funding lender (broker can match you with fair-penalty monolines)",
    footprint: "Major Canadian provinces (strongest presence in Ontario, BC, and Alberta)",
    summary:
      "Discount-focused Canadian mortgage brokerage known for aggressive rate buy-downs across monoline lenders, credit unions, and broker-channel banks.",
    whenToChoose: [
      "You are laser-focused on securing one of the lowest headline rates through broker volume buy-downs",
      "You want a broker to shop monoline lenders and broker-channel banks on a single credit pull",
      "You are renewing or switching an existing mortgage and want a strong written quote for leverage",
      "You want access to alternative or flexible underwriting options beyond a single bank's rules",
    ],
    pros: [
      "Aggressive rate discounting frequently places Butler near the bottom of Canadian rate tables",
      "Multi-lender access lets you compare monoline fair-penalty products against bank specials",
      "One application covers insured purchases, uninsured refinances, and straight switches",
      "Experienced with high-ratio Ontario, BC, and Alberta files",
    ],
    cons: [
      "As a brokerage, your ongoing mortgage servicing is handled by the underlying funding lender",
      "Ultra-low promotional rates can carry stricter closing windows or restricted terms — verify details",
      "No bundled retail banking or branch ecosystem",
    ],
  },
  vancity: {
    slug: "vancity",
    name: "Vancity",
    shortName: "Vancity",
    href: "/lenders/vancity/",
    channel: "British Columbia member-owned credit union",
    helocProduct: "Vancity Home Equity Line of Credit and Mixer Mortgage options",
    penaltyStyle: "Credit union IRD calculation (confirm posted vs discounted benchmark on your commitment)",
    footprint: "Metro Vancouver, Fraser Valley, Victoria, and Squamish (British Columbia)",
    summary:
      "BC's largest community credit union, offering Mixer Mortgages, eco-home financing, local underwriting, and competitive BC-focused rates.",
    whenToChoose: [
      "You are buying or renewing in Metro Vancouver, Victoria, or the Fraser Valley and value local BC underwriting",
      "You want a Mixer Mortgage that splits your balance between fixed and variable portions",
      "You prefer banking with a member-owned, values-based BC credit union rather than a national bank",
      "You qualify for Vancity's specialized BC programs such as co-ownership or energy-efficiency incentives",
    ],
    pros: [
      "Deep local expertise in Metro Vancouver and Vancouver Island property types (strata, laneway, leasehold)",
      "Mixer Mortgage lets borrowers hedge rate risk with both fixed and variable tranches",
      "Member-owned credit union structure with community profit-sharing",
      "Competitive posted specials tailored to BC's higher average loan balances",
    ],
    cons: [
      "Geographic membership limited to British Columbia service areas",
      "Smaller national branch footprint if you relocate out of province",
      "Published headline rates may trail national online-only brokers on plain insured files",
    ],
  },
  coastcapital: {
    slug: "coastcapital",
    name: "Coast Capital Savings",
    shortName: "Coast Capital",
    href: "/lenders/coastcapital/",
    channel: "Federal credit union (BC roots with expanding digital reach)",
    helocProduct: "Coast Capital Home Equity Line of Credit",
    penaltyStyle: "Credit union IRD rules — confirm calculation sheet before signing closed fixed terms",
    footprint: "British Columbia branch network plus federal credit union coverage across Canada",
    summary:
      "Canada's largest federal credit union by membership, offering member-friendly mortgages, digital tools, and competitive BC and national specials.",
    whenToChoose: [
      "You want a federally regulated credit union with strong BC roots and nationwide portability",
      "You are comparing BC credit union rates on a 3-year or 5-year fixed renewal or purchase",
      "You appreciate credit union service paired with digital banking and competitive fee structures",
      "Coast Capital's live insured or uninsured special undercuts rival BC lenders today",
    ],
    pros: [
      "Federal credit union status provides broader portability than provincially restricted credit unions",
      "Strong BC local market knowledge for strata, townhouse, and Metro Vancouver appraisals",
      "Competitive fixed and variable specials plus member banking perks",
      "Straightforward HELOC and renewal options without Big 6 cross-sell pressure",
    ],
    cons: [
      "Physical branch footprint remains concentrated in British Columbia",
      "Less comprehensive multi-segment HELOC tooling than Big 6 STEP or Homeline plans",
      "Rate sheet still needs comparison against monoline brokers on pure price",
    ],
  },
  meridian: {
    slug: "meridian",
    name: "Meridian Credit Union",
    shortName: "Meridian",
    href: "/lenders/meridian/",
    channel: "Ontario's largest credit union (direct branch, mobile specialist, and broker partner)",
    helocProduct: "Meridian Flex Line Mortgage (readvanceable mortgage + line of credit)",
    penaltyStyle: "Credit union IRD structure — typically transparent compared to Big 6 posted spreads",
    footprint: "Ontario branches + digital servicing (provincially regulated in Ontario)",
    summary:
      "Ontario's largest credit union, pairing competitive fixed and variable specials with the Meridian Flex Line Mortgage and local Ontario advisors.",
    whenToChoose: [
      "You are buying, renewing, or refinancing in Ontario and want a strong alternative to the Big 6 banks",
      "You want a Meridian Flex Line Mortgage with readvanceable equity access",
      "You want flexible annual prepayment privileges and local Ontario underwriting",
      "Meridian's live 3-year or 5-year special beats Ontario bank offers on your loan tier",
    ],
    pros: [
      "Strong Ontario-focused rates that frequently rival or undercut Big 6 bank specials",
      "Generous annual prepayment and payment-increase privileges on standard closed terms",
      "Meridian Flex Line offers readvanceable HELOC access without Big 6 banking fees",
      "Accessible directly in Ontario branches or through partner mortgage brokers",
    ],
    cons: [
      "Primary lending footprint is focused on Ontario properties",
      "Not ideal if you expect to port your mortgage to another province during the term",
      "Headline rates can still be beaten by bare-bones national online brokers on insured deals",
    ],
  },
  atb: {
    slug: "atb",
    name: "ATB Financial",
    shortName: "ATB Financial",
    href: "/lenders/atb/",
    channel: "Alberta Crown corporation financial institution (branch and broker access)",
    helocProduct: "ATB Access Mortgage / Home Equity Line of Credit",
    penaltyStyle: "Standard closed fixed IRD or 3-month interest (confirm ATB posted vs contract discount)",
    footprint: "Alberta exclusively (Calgary, Edmonton, and communities province-wide)",
    summary:
      "Alberta's homegrown financial institution with deep local real estate underwriting, province-wide branches, and competitive Alberta mortgage specials.",
    whenToChoose: [
      "You are purchasing, renewing, or refinancing in Alberta and want an institution built for Alberta's economy",
      "You own rural, acreage, or oil-and-gas-linked income profiles where local Alberta underwriting helps",
      "You want branch service across Alberta without defaulting to a Toronto-headquartered Big 6 bank",
      "ATB's live fixed or variable special beats national bank quotes in Calgary or Edmonton",
    ],
    pros: [
      "Deep Alberta underwriting familiarity with acreages, energy-sector pay structures, and local appraisals",
      "Deposits backed by the Province of Alberta with broad local branch coverage",
      "Competitive Alberta fixed and variable rates plus HELOC options",
      "Works with both direct branch clients and Alberta mortgage brokers",
    ],
    cons: [
      "Lending footprint is strictly limited to Alberta properties",
      "Cannot port an ATB mortgage to a home outside Alberta if you relocate",
      "Still worth benchmarking against monoline brokers and Big 6 retention quotes",
    ],
  },
  firstnational: {
    slug: "firstnational",
    name: "First National Financial",
    shortName: "First National",
    href: "/lenders/firstnational/",
    channel: "Canada's largest non-bank monoline mortgage lender (exclusively via mortgage brokers)",
    helocProduct: "Standard conventional & insured mortgages (no retail bank HELOC bundle)",
    penaltyStyle: "Fair-penalty monoline IRD using discounted contract/comparison rates rather than inflated Big 6 posted rates",
    footprint: "Nationwide across Canada via accredited mortgage brokers",
    summary:
      "Canada's largest monoline lender, prized by brokers for fair IRD break penalties, clean standard charges, and strong My Mortgage portal servicing.",
    whenToChoose: [
      "You want a fair-penalty fixed mortgage where breaking early will not trigger a Big 6 posted-rate IRD shock",
      "You prefer a standard (non-collateral) mortgage charge so switching lenders at renewal stays cheap and fast",
      "You are working with a mortgage broker and want sharp insured or insurable rates with strong prepayment privileges",
      "You do not need a retail chequing account or branch HELOC bundled into your mortgage",
    ],
    pros: [
      "Fair monoline IRD penalty calculation can save thousands vs Big 6 banks if you break early",
      "Standard charge registration makes switching at renewal simpler and lower-cost",
      "Strong prepayment privileges and reputable online My Mortgage self-service portal",
      "Consistent broker-channel pricing across insured, insurable, and uninsured tiers",
    ],
    cons: [
      "Only accessible through licensed Canadian mortgage brokers (no retail branches)",
      "Does not offer a bundled readvanceable HELOC like RBC Homeline or TD FlexLine",
      "No everyday retail banking products to cross-bundle",
    ],
  },
  rfa: {
    slug: "rfa",
    name: "RFA Mortgage",
    shortName: "RFA",
    href: "/lenders/rfa/",
    channel: "Canadian Schedule I bank & monoline-style lender (primarily through mortgage brokers)",
    helocProduct: "Standard closed fixed and variable mortgages (focused on clean mortgage lending)",
    penaltyStyle: "Monoline-style IRD on closed fixed terms (confirm current RFA benchmark rules on commitment)",
    footprint: "Nationwide across Canada through mortgage brokers",
    summary:
      "Schedule I bank and broker-channel lender (formerly Street Capital) known for sharp insured and insurable fixed rates and straightforward terms.",
    whenToChoose: [
      "You are shopping through a mortgage broker and RFA posts a lower insured or insurable rate than rival monolines",
      "You want a Schedule I Canadian bank behind a streamlined broker-channel mortgage",
      "You prioritize low contract rate and standard charge portability over branch banking",
      "You are comparing monoline renewals and switches where closing costs and break penalties matter",
    ],
    pros: [
      "Competitive broker-channel fixed and variable pricing across Canada",
      "Streamlined focus on residential mortgages without branch cross-selling",
      "Standard mortgage charge keeps future renewal switches straightforward",
      "Backed by a federally regulated Canadian Schedule I bank",
    ],
    cons: [
      "Broker-channel origination means no retail branch walk-in support",
      "No bundled readvanceable HELOC ecosystem like Big 6 banks",
      "Confirm whether your specific promo product is full-feature or rate-restricted before signing",
    ],
  },
  tangerine: {
    slug: "tangerine",
    name: "Tangerine",
    shortName: "Tangerine",
    href: "/lenders/tangerine/",
    channel: "Digital direct bank (wholly owned subsidiary of Scotiabank)",
    helocProduct: "Tangerine Home Equity Line of Credit (standalone digital HELOC)",
    penaltyStyle: "Transparent online-bank IRD / 3-month interest; uses collateral charge registration",
    footprint: "Nationwide across Canada via online and phone servicing",
    summary:
      "Scotiabank-owned digital bank offering simple online mortgages, transparent posted rates without branch haggling, and a portable digital HELOC.",
    whenToChoose: [
      "You already bank digitally with Tangerine and want a clean, no-haggle online mortgage experience",
      "You want a straightforward portable mortgage with solid annual prepayment options and no branch appointments",
      "You are comparing online banks on a simple renewal, refinance, or purchase",
      "Tangerine's live fixed or variable rate beats competing direct-bank offers today",
    ],
    pros: [
      "Clean, transparent published rates without inflated Big 6 posted-rate theater",
      "Backed by Scotiabank with full online account management",
      "Solid prepayment privileges and optional Tangerine HELOC",
      "Zero branch appointments required from application through funding",
    ],
    cons: [
      "Collateral charge registration can add legal fees if you switch away at renewal",
      "Less room to negotiate custom discretionary rate discounts than Big 6 branches",
      "Not available through external mortgage brokers",
    ],
  },
  simplii: {
    slug: "simplii",
    name: "Simplii Financial",
    shortName: "Simplii",
    href: "/lenders/simplii/",
    channel: "Digital direct banking division of CIBC",
    helocProduct: "Simplii Financial Secured Line of Credit (HELOC)",
    penaltyStyle: "CIBC-backed closed-term IRD / 3-month interest rules — confirm posted vs discounted benchmark",
    footprint: "Nationwide across Canada (excluding Quebec for most Simplii retail products)",
    summary:
      "CIBC's direct digital banking brand delivering online and phone mortgage specialists, competitive specials, and no-fee everyday banking integration.",
    whenToChoose: [
      "You already use Simplii Financial for no-fee chequing and want your mortgage managed in the same digital ecosystem",
      "You want CIBC-backed mortgage reliability with phone/online specialist support instead of branch visits",
      "You are outside Quebec and Simplii's live fixed or variable special beats competing digital banks",
      "You want access to a Secured Line of Credit alongside your mortgage",
    ],
    pros: [
      "Backed by CIBC's balance sheet and mortgage servicing infrastructure",
      "Competitive direct-bank specials and periodic cash-back incentives",
      "Pairs cleanly with Simplii's no-fee digital chequing accounts",
      "Dedicated phone mortgage specialists guide applications remotely",
    ],
    cons: [
      "Generally not available to Quebec residents",
      "Does not participate in the independent mortgage broker channel",
      "Check closed fixed IRD penalty math carefully since it mirrors parent-bank policies",
    ],
  },
  manulife: {
    slug: "manulife",
    name: "Manulife Bank",
    shortName: "Manulife",
    href: "/lenders/manulife/",
    channel: "Schedule I Canadian bank (available direct and through financial advisors / brokers)",
    helocProduct: "Manulife One all-in-one mortgage, chequing, and HELOC account",
    penaltyStyle: "Manulife One main account is open/variable (zero break penalty on main variable portion); fixed sub-accounts carry standard IRD",
    footprint: "Nationwide across Canada",
    summary:
      "Home of the Manulife One all-in-one account combining mortgage, chequing, and HELOC in one daily-interest balance, plus traditional Select mortgages.",
    whenToChoose: [
      "You generate strong monthly cash-flow surpluses and want every dollar of paycheque sitting against your mortgage balance daily",
      "You want the flexibility to lock fixed sub-accounts inside Manulife One while keeping an open variable main account",
      "You are self-employed or earn irregular commissions/bonuses and want frictionless lump-sum paydowns and re-borrowing",
      "You want to compare Manulife Select traditional fixed rates against Big 6 specials",
    ],
    pros: [
      "Manulife One calculates interest daily on net balance, cutting interest immediately whenever income lands",
      "No penalty to pay down unlimited principal on the open variable Manulife One main account",
      "Option to lock portions into fixed-rate sub-accounts for payment certainty",
      "Also offers traditional Manulife Select mortgages for borrowers who do not want an all-in-one account",
    ],
    cons: [
      "Manulife One's variable Base Rate sits above discounted closed 5-year fixed rates — without cash-flow discipline it costs more",
      "Monthly account administration fee applies to Manulife One",
      "Easy re-borrowing access can slow payoff for households that treat home equity like spending cash",
    ],
  },
};

interface PairSpec {
  slug: string;
  leftSlug: keyof typeof PROFILES;
  rightSlug: keyof typeof PROFILES;
  h1: string;
  title: string;
  seoDescription: string;
  keywords: string;
  intro: string;
  framework: CompareFramework[];
  extraFaqs: { question: string; answer: string }[];
}

function buildComparisonPage(spec: PairSpec): ComparisonPage {
  const left = PROFILES[spec.leftSlug];
  const right = PROFILES[spec.rightSlug];

  const leftSide: CompareSide = {
    name: left.name,
    shortName: left.shortName,
    lenderSlug: left.slug,
    href: left.href,
    summary: left.summary,
    whenToChoose: left.whenToChoose,
    pros: left.pros,
    cons: left.cons,
  };

  const rightSide: CompareSide = {
    name: right.name,
    shortName: right.shortName,
    lenderSlug: right.slug,
    href: right.href,
    summary: right.summary,
    whenToChoose: right.whenToChoose,
    pros: right.pros,
    cons: right.cons,
  };

  return {
    slug: spec.slug,
    kind: "lender",
    h1: spec.h1,
    title: spec.title,
    seoDescription: spec.seoDescription,
    keywords: spec.keywords,
    intro: spec.intro,
    left: leftSide,
    right: rightSide,
    framework: spec.framework,
    faqs: (ctx: CompareFaqContext): CompareFaq[] => [
      {
        question: `Is ${left.shortName} or ${right.shortName} cheaper for a 5-year fixed mortgage today?`,
        answer: `In today's daily feed, ${left.shortName}'s 5-year fixed insured rate is ${fmtRate(ctx.leftLender?.fixed5Insured)} and uninsured is ${fmtRate(ctx.leftLender?.fixed5Uninsured)}. ${right.shortName}'s 5-year fixed insured rate is ${fmtRate(ctx.rightLender?.fixed5Insured)} and uninsured is ${fmtRate(ctx.rightLender?.fixed5Uninsured)}. Always compare matching insurance labels — insured (<20% down) vs uninsured (20%+ down).`,
      },
      {
        question: `How do ${left.shortName} and ${right.shortName} 5-year variable rates compare?`,
        answer: `${left.shortName}'s 5-year variable insured is ${fmtRate(ctx.leftLender?.variable5Insured)} and uninsured is ${fmtRate(ctx.leftLender?.variable5Uninsured)}. ${right.shortName}'s 5-year variable insured is ${fmtRate(ctx.rightLender?.variable5Insured)} and uninsured is ${fmtRate(ctx.rightLender?.variable5Uninsured)}. Variable quotes are priced as a spread to the lender's prime rate and move when Bank of Canada adjusts rates.`,
      },
      ...spec.extraFaqs,
    ],
  };
}

const PAIR_SPECS: PairSpec[] = [
  // ── Remaining 8 Big-5 Pairs (completing all 10 Big-5 matchups) ────────────
  {
    slug: "rbc-vs-scotiabank",
    leftSlug: "rbc",
    rightSlug: "scotiabank",
    h1: "RBC vs Scotiabank Mortgage Rates",
    title: "RBC vs Scotiabank Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare RBC vs Scotiabank mortgages in Canada: RBC Homeline Plan vs Scotia STEP, broker access, and live 5-year fixed and variable rates.",
    keywords:
      "RBC vs Scotiabank mortgage, RBC Homeline vs Scotiabank STEP, Scotiabank vs RBC mortgage rates, Big 5 mortgage comparison Canada",
    intro:
      "RBC vs Scotiabank is a classic Canadian Big 5 matchup, especially for borrowers weighing readvanceable HELOCs. RBC counters with the RBC Homeline Plan and direct-only branch/specialist pricing, while Scotiabank offers the Scotia Total Equity Plan (STEP), adjustable-payment variable mortgages, and wide independent broker access. Compare both banks' live 5-year rates below, then match the product structure to how you plan to pay down or borrow equity.",
    framework: [
      {
        heading: "Homeline Plan vs Scotia STEP",
        body: "Both products register a collateral charge that lets you split balances across mortgage segments and a revolving line of credit. STEP lets you hold up to three separate mortgage terms plus a line of credit; Homeline also supports multiple segments with RBC's Double-Up payment privilege. If you will never tap home equity, skip the collateral package and negotiate a plain mortgage.",
      },
      {
        heading: "Variable payment mechanics differ",
        body: "RBC variable mortgages historically keep monthly payments fixed while adjusting the principal-interest split (subject to trigger rates). Scotiabank offers adjustable-payment variables where payments move with prime so your amortization stays on schedule. Choose based on whether cash-flow predictability or amortization discipline matters more.",
      },
      {
        heading: "Direct-only vs broker channel",
        body: "RBC does not fund through external mortgage brokers, so you must obtain an RBC quote directly. Scotiabank works both directly and through independent brokers — making it easy for a broker to pit Scotiabank against monoline lenders and hand you a written quote to take back to RBC.",
      },
      {
        heading: "Negotiate past posted rates",
        body: "Neither bank's online posted sheet is its floor. Put competing 3-year and 5-year quotes on paper with identical amortization, prepayment privileges, and cash-back clawback terms before signing.",
      },
    ],
    extraFaqs: [
      {
        question: "Which is better: RBC Homeline Plan or Scotiabank STEP?",
        answer:
          "Both are premier Canadian readvanceable mortgage-plus-HELOC bundles. Scotiabank STEP shines when you want multiple distinct fixed/variable tranches and broker-channel origination; RBC Homeline excels if you already bank at RBC and value Double-Up payment flexibility. Compare written rates on both the mortgage and HELOC portions.",
      },
      {
        question: "How do RBC and Scotiabank variable mortgages handle rate hikes?",
        answer:
          "RBC's standard variable keeps your regular payment static until a trigger rate is reached, shifting more payment toward interest when prime rises. Scotiabank's adjustable variable raises or lowers your payment immediately with prime so you stay on your original amortization timeline.",
      },
      {
        question: "Can a mortgage broker get me both RBC and Scotiabank rates?",
        answer:
          "An independent Canadian mortgage broker can quote Scotiabank (alongside TD and monoline lenders), but RBC only originates through its own branches and mobile mortgage specialists. Getting both quotes directly takes one extra call and often improves your negotiating leverage.",
      },
      {
        question: "Are break penalties lower at RBC or Scotiabank?",
        answer:
          "Both banks use Big 6 posted-rate Interest Rate Differential (IRD) formulas on closed fixed mortgages, which can result in steep break penalties compared to monoline lenders. Variable mortgages at both banks carry a simpler three-month-interest penalty.",
      },
    ],
  },
  {
    slug: "rbc-vs-bmo",
    leftSlug: "rbc",
    rightSlug: "bmo",
    h1: "RBC vs BMO Mortgage Rates",
    title: "RBC vs BMO Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare RBC vs BMO mortgages in Canada: Homeline Plan vs Homeowner ReadiLine, prepayment limits, rate holds, and live 5-year rates.",
    keywords:
      "RBC vs BMO mortgage, BMO vs RBC mortgage rates, RBC Homeline vs BMO ReadiLine, Big 5 mortgage rates Canada",
    intro:
      "RBC and BMO are two direct-channel Big 5 heavyweights with distinct strengths. BMO stands out for its long standard rate-hold window and generous annual prepayment privileges on full-feature fixed terms, while RBC pairs nationwide mobile specialists with the RBC Homeline Plan and Double-Up payment feature. Use today's live feed below to compare apples-to-apples insured and uninsured rates.",
    framework: [
      {
        heading: "Rate-hold length for active house hunters",
        body: "If your closing date is more than three months out, confirm each bank's exact rate-hold policy in writing. BMO has historically offered a longer standard rate guarantee than most peers, which can shield you if bond yields climb before closing.",
      },
      {
        heading: "Prepayment flexibility: Double-Up vs annual lump sums",
        body: "RBC lets you Double-Up any regular payment and make annual lump-sum contributions, while BMO's standard closed mortgages emphasize higher annual lump-sum caps and payment increases (watch out for restrictive Smart Fixed options that trim these privileges).",
      },
      {
        heading: "Homeline Plan vs Homeowner ReadiLine",
        body: "Both banks bundle a mortgage with a readvanceable line of credit. Compare not only the 5-year mortgage rate, but also the HELOC prime spread and whether moving lenders at renewal will incur collateral discharge legal fees.",
      },
      {
        heading: "Both require direct negotiation",
        body: "Neither RBC nor BMO distributes widely through independent brokers, meaning you should still pull a monoline or digital broker quote to anchor your negotiation with both bank specialists.",
      },
    ],
    extraFaqs: [
      {
        question: "Does RBC or BMO have better prepayment privileges?",
        answer:
          "BMO's full-feature closed mortgages typically offer generous annual lump-sum and payment-increase limits, while RBC stands out for its flexible Double-Up payment option. Be sure to verify whether a discounted BMO Smart Fixed quote restricts prepayment limits before choosing.",
      },
      {
        question: "How do RBC Homeline and BMO Homeowner ReadiLine compare?",
        answer:
          "Both combine a mortgage and a readvanceable HELOC whose limit grows as principal is repaid. Ask each bank for the exact HELOC rate spread to prime, sub-account lock-in options, and legal discharge costs before registering a collateral charge.",
      },
      {
        question: "Which bank offers a longer mortgage rate hold: RBC or BMO?",
        answer:
          "BMO is well known for offering up to a 130-day rate guarantee on eligible pre-approvals, while standard Big 6 holds are typically 90 to 120 days. Confirm the current hold duration and whether it applies to your specific promotional rate.",
      },
      {
        question: "Should I check a monoline lender before signing with RBC or BMO?",
        answer:
          "Yes. Both banks use Big 6 posted-rate IRD penalty calculations on closed fixed terms. Getting a written quote from a monoline lender or digital broker gives you both a lower-penalty alternative and leverage to sharpen RBC's or BMO's branch offer.",
      },
    ],
  },
  {
    slug: "rbc-vs-cibc",
    leftSlug: "rbc",
    rightSlug: "cibc",
    h1: "RBC vs CIBC Mortgage Rates",
    title: "RBC vs CIBC Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare RBC vs CIBC mortgages in Canada: RBC Homeline vs CIBC Home Power Plan, cash-back promos, and live 5-year fixed and variable rates.",
    keywords:
      "RBC vs CIBC mortgage, RBC Homeline vs CIBC Home Power Plan, CIBC vs RBC mortgage rates, Big 5 mortgage comparison",
    intro:
      "RBC and CIBC compete fiercely for Canadian purchases and renewals, especially among existing retail banking clients and newcomers. RBC emphasizes the Homeline Plan and Double-Up prepayment flexibility; CIBC competes with the Home Power Plan, transparent published specials, and periodic cash-back incentives. Compare their live insured and uninsured rates below before asking either bank to sharpen its pencil.",
    framework: [
      {
        heading: "Homeline Plan vs Home Power Plan",
        body: "Both banks offer readvanceable mortgage-plus-HELOC bundles registered as collateral charges. Compare how easily you can lock in HELOC balances into fixed term segments and what prime spread applies to the revolving line.",
      },
      {
        heading: "Price cash-back against the contract rate",
        body: "CIBC and RBC both run seasonal cash-back promotions on new mortgages and switches. Always compute the 5-year total cost including interest and cash-back clawback rules — a slightly lower contract rate often beats upfront cash over a full term.",
      },
      {
        heading: "Check penalty exposure on closed fixed terms",
        body: "Both banks calculate closed fixed break penalties using posted-rate IRD math. If there is a meaningful chance you will move or refinance inside five years, weigh a 3-year fixed, a variable rate, or a fair-penalty monoline alternative.",
      },
      {
        heading: "Leverage written quotes across both banks",
        body: "Because both RBC and CIBC operate direct specialist channels, putting CIBC's written commitment in front of an RBC specialist (or vice versa) frequently unlocks discretionary pricing below published specials.",
      },
    ],
    extraFaqs: [
      {
        question: "What is the difference between RBC Homeline and CIBC Home Power Plan?",
        answer:
          "Both products combine an amortized mortgage with a readvanceable HELOC whose available credit increases as you pay down principal. Differences come down to the quoted mortgage rate, HELOC prime spread, minimum segment lock-in amounts, and your existing everyday banking relationship.",
      },
      {
        question: "Does CIBC or RBC offer better cash-back mortgage promos?",
        answer:
          "Promotional cash-back tiers change seasonally at both banks and depend on mortgage size and chequing account bundles. Remember that cash-back is clawed back pro-rata if you break or switch the mortgage early, so calculate net 5-year cost first.",
      },
      {
        question: "Can I switch from RBC to CIBC at renewal without a penalty?",
        answer:
          "Yes, switching at maturity carries no prepayment penalty. However, if your existing mortgage is registered as a collateral charge (such as Homeline or Home Power Plan), switching lenders may require legal discharge fees unless the incoming bank covers switch costs.",
      },
      {
        question: "How do RBC and CIBC prepayment privileges compare?",
        answer:
          "Both banks allow annual lump-sum prepayments and payment increases on standard closed mortgages, with RBC also highlighting its Double-Up feature. Always confirm exact percentages on your mortgage commitment rather than assuming marketing defaults apply to discounted promos.",
      },
    ],
  },
  {
    slug: "td-vs-scotiabank",
    leftSlug: "td",
    rightSlug: "scotiabank",
    h1: "TD vs Scotiabank Mortgage Rates",
    title: "TD vs Scotiabank Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare TD vs Scotiabank mortgages in Canada: TD FlexLine vs Scotia STEP, static vs adjustable variable rates, and live 5-year rates.",
    keywords:
      "TD vs Scotiabank mortgage, TD FlexLine vs Scotia STEP, Scotiabank vs TD mortgage rates, Big 5 broker mortgages",
    intro:
      "TD and Scotiabank are the two Big 5 banks with the strongest footprint in both retail branches and the independent Canadian mortgage broker channel. That makes them a head-to-head favourite for borrowers comparing readvanceable HELOCs (TD FlexLine vs Scotia STEP) and variable-rate mechanics (TD static-payment vs Scotiabank adjustable-payment). Review today's live 5-year rates below.",
    framework: [
      {
        heading: "TD FlexLine vs Scotia STEP",
        body: "Both are industry-leading readvanceable collateral mortgages. TD FlexLine pairs revolving credit with fixed term portions; Scotia STEP supports up to three mortgage terms plus a line of credit or credit products under one charge. Compare HELOC spreads and segment conversion fees side by side.",
      },
      {
        heading: "Static vs adjustable variable payments",
        body: "TD's variable mortgages keep your regular payment fixed when prime changes (until a trigger rate is hit), smoothing monthly budgets. Scotiabank's adjustable variable changes your payment immediately with prime, protecting your amortization schedule.",
      },
      {
        heading: "Broker-channel pricing leverage",
        body: "Because both TD and Scotiabank actively fund through independent brokers, one broker application can price both banks alongside monoline lenders on a single credit check.",
      },
      {
        heading: "Watch collateral-charge switching costs",
        body: "TD registers virtually all mortgages as collateral charges, and Scotiabank uses collateral charges on STEP. If you plan to shop aggressively at renewal, ask upfront whether the incoming lender will cover legal transfer fees.",
      },
    ],
    extraFaqs: [
      {
        question: "Is TD FlexLine or Scotiabank STEP better for home equity?",
        answer:
          "Both let you borrow back paid-down principal without re-qualifying. Scotia STEP is popular with borrowers who want multiple distinct fixed and variable sub-mortgages plus a line of credit, while TD FlexLine appeals to borrowers wanting revolving and fixed-portion integration inside TD banking.",
      },
      {
        question: "What is the biggest difference between TD and Scotiabank variable mortgages?",
        answer:
          "TD offers static-payment variables (your payment stays the same when prime moves unless you hit the trigger rate), whereas Scotiabank offers adjustable-payment variables (your monthly payment moves immediately with prime so your amortization stays on track).",
      },
      {
        question: "Can a mortgage broker compare TD and Scotiabank for me?",
        answer:
          "Yes. Both TD and Scotiabank are major broker-channel lenders in Canada, allowing licensed brokers to submit and price both alongside monoline alternatives.",
      },
      {
        question: "Does TD or Scotiabank charge lower break penalties?",
        answer:
          "On closed fixed terms, both use Big 6 posted-rate IRD formulas that can be costly if rates drop. On variable terms, both charge three months' interest. If break flexibility is critical, compare a monoline lender as well.",
      },
    ],
  },
  {
    slug: "td-vs-bmo",
    leftSlug: "td",
    rightSlug: "bmo",
    h1: "TD vs BMO Mortgage Rates",
    title: "TD vs BMO Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare TD vs BMO mortgages in Canada: TD FlexLine vs BMO Smart Fixed & ReadiLine, collateral charges, and live 5-year rates.",
    keywords:
      "TD vs BMO mortgage, BMO vs TD mortgage rates, TD FlexLine vs BMO ReadiLine, Canadian bank mortgage comparison",
    intro:
      "TD and BMO offer two distinct Big 5 experiences. TD pairs nationwide branch hours with broker-channel access, static-payment variable mortgages, and the TD FlexLine collateral mortgage. BMO focuses on direct branch/specialist origination, long pre-approval rate holds, Smart Fixed options, and strong annual prepayment allowances. Compare their live rates below.",
    framework: [
      {
        heading: "Collateral charge vs standard charge options",
        body: "TD registers standard mortgages as collateral charges, which simplifies future borrowing at TD but can add legal steps if you switch lenders at renewal. Ask BMO whether your quoted product uses a standard or collateral registration.",
      },
      {
        heading: "Rate hold and prepayment rules",
        body: "BMO's long standard rate guarantee helps buyers with extended closing dates, and full-feature BMO fixed terms offer high lump-sum limits. TD balances competitive prepayment options with easy online lump-sum execution and broker-channel rate matching.",
      },
      {
        heading: "TD FlexLine vs BMO Homeowner ReadiLine",
        body: "If you want readvanceable equity access, compare both products' mortgage rates, HELOC spreads to prime, and minimum balance rules for locking revolving amounts into fixed segments.",
      },
      {
        heading: "Get written specials on identical terms",
        body: "Never compare TD's insured rate against BMO's uninsured rate, or a full-feature mortgage against a restricted Smart Fixed tier. Match amortization, insurance status, and prepayment privileges line for line.",
      },
    ],
    extraFaqs: [
      {
        question: "Does TD or BMO make it easier to switch at renewal?",
        answer:
          "TD uses a collateral charge registration by default, which can require legal discharge fees when transferring to a new lender at renewal (though many incoming lenders cover switch costs). Confirm with BMO whether your product uses a standard or collateral charge.",
      },
      {
        question: "Which has better prepayment privileges: TD or BMO?",
        answer:
          "BMO's standard closed mortgages typically allow larger annual lump-sum prepayments than most peers, though restricted Smart Fixed offers may have lower caps. TD also allows annual lump sums and payment increases — always check the exact percentage on your commitment.",
      },
      {
        question: "Is TD FlexLine better than BMO Homeowner ReadiLine?",
        answer:
          "Both give you readvanceable HELOC access as you repay mortgage principal. Compare the total cost of the mortgage tranche plus the revolving HELOC spread and choose whichever bank wins on written pricing and everyday banking convenience.",
      },
      {
        question: "Can a mortgage broker quote both TD and BMO?",
        answer:
          "Independent mortgage brokers widely access TD, whereas BMO primarily originates through its own branches and mortgage specialists. Getting a broker quote for TD (and monolines) alongside a direct BMO quote gives you full coverage.",
      },
    ],
  },
  {
    slug: "td-vs-cibc",
    leftSlug: "td",
    rightSlug: "cibc",
    h1: "TD vs CIBC Mortgage Rates",
    title: "TD vs CIBC Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare TD vs CIBC mortgages in Canada: TD FlexLine vs CIBC Home Power Plan, cash-back offers, and live 5-year fixed and variable rates.",
    keywords:
      "TD vs CIBC mortgage, CIBC vs TD mortgage rates, TD FlexLine vs CIBC Home Power Plan, Big 5 mortgages Canada",
    intro:
      "TD and CIBC are two of the most frequently cross-shopped Big 5 banks in Ontario and across Canada. TD brings broker-channel reach, extended branch hours, and the TD FlexLine; CIBC counters with the Home Power Plan, newcomer programs, and aggressive seasonal cash-back specials. Review their live insured and uninsured 5-year rates below.",
    framework: [
      {
        heading: "TD FlexLine vs CIBC Home Power Plan",
        body: "Both products pair fixed or variable mortgage tranches with a readvanceable HELOC. Check the revolving line spread above prime, setup/appraisal fees, and whether you actually need equity access during your next term.",
      },
      {
        heading: "Broker access vs direct mobile advisors",
        body: "TD is accessible both in-branch and via independent mortgage brokers, whereas CIBC primarily originates through its own branches and mobile mortgage advisors. Comparing a broker TD quote with a direct CIBC advisor quote often reveals meaningful pricing gaps.",
      },
      {
        heading: "Evaluate cash-back clawbacks honestly",
        body: "Both banks advertise cash-back tiers for new mortgages and switches. Factor in pro-rated clawback risk if you might sell, refinance, or break early before celebrating an upfront cheque.",
      },
      {
        heading: "Check both 3-year and 5-year fixed cells",
        body: "Many Canadian renewers compare 3-year fixed terms alongside 5-year fixed specials to limit IRD exposure. Run both quotes through our payment and renewal calculators before locking.",
      },
    ],
    extraFaqs: [
      {
        question: "How do TD FlexLine and CIBC Home Power Plan compare?",
        answer:
          "Both register a collateral charge combining your mortgage and a readvanceable HELOC. Your credit limit grows as principal is repaid. Compare written mortgage rates, HELOC prime spreads, and appraisal/legal fee rebates to pick the stronger package.",
      },
      {
        question: "Which bank is better for variable mortgages: TD or CIBC?",
        answer:
          "Both TD and CIBC have historically offered static-payment variable mortgages where regular payments remain fixed until a trigger rate is hit (confirm current product rules on your commitment). Compare the prime spread and conversion-to-fixed terms side by side.",
      },
      {
        question: "Does TD or CIBC offer better rates for mortgage renewals?",
        answer:
          "Renewal pricing depends heavily on whether you negotiate with a competing written offer. Initial renewal letters from either bank rarely reflect their lowest retention rate — use today's live feed and a broker quote as leverage.",
      },
      {
        question: "Are break penalties different between TD and CIBC?",
        answer:
          "Both banks use Big 6 posted-rate IRD formulas on closed fixed mortgages, meaning early break penalties can be steep at either bank. Variable mortgages carry a three-month-interest penalty.",
      },
    ],
  },
  {
    slug: "bmo-vs-scotiabank",
    leftSlug: "bmo",
    rightSlug: "scotiabank",
    h1: "BMO vs Scotiabank Mortgage Rates",
    title: "BMO vs Scotiabank Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare BMO vs Scotiabank mortgages in Canada: Homeowner ReadiLine vs Scotia STEP, rate holds, and live 5-year fixed and variable rates.",
    keywords:
      "BMO vs Scotiabank mortgage, Scotiabank vs BMO mortgage rates, BMO ReadiLine vs Scotia STEP, Big 5 mortgage comparison",
    intro:
      "Comparing BMO and Scotiabank pits BMO's long pre-approval rate guarantees and generous lump-sum prepayment limits against Scotiabank's flexible Scotia Total Equity Plan (STEP), adjustable-payment variable mortgages, and broker-channel reach. Use the live rate table below to check who leads today on your exact term and down-payment tier.",
    framework: [
      {
        heading: "Homeowner ReadiLine vs Scotia STEP",
        body: "Scotiabank's STEP lets you organize up to three mortgage terms alongside credit lines under one collateral charge. BMO's Homeowner ReadiLine also pairs mortgage and readvanceable credit — compare HELOC prime spreads and legal transfer terms.",
      },
      {
        heading: "Variable payment behavior",
        body: "Scotiabank's adjustable variable changes monthly payments immediately when prime moves so amortization stays intact. Confirm BMO's current variable payment structure and rate cap rules before picking a floating rate.",
      },
      {
        heading: "Long closing protection vs broker shopping",
        body: "BMO's extended rate hold helps buyers with 4-month closing timelines, while Scotiabank's presence in the independent broker channel lets brokers bundle it into a wider multi-lender rate shop.",
      },
      {
        heading: "Watch restricted fixed products",
        body: "If BMO quotes a discounted Smart Fixed product, verify its prepayment, portability, and refinance clauses against a full-feature Scotiabank fixed mortgage so you are not trading flexibility for a tiny rate shave.",
      },
    ],
    extraFaqs: [
      {
        question: "Is BMO Homeowner ReadiLine or Scotiabank STEP more flexible?",
        answer:
          "Scotia STEP is widely regarded as one of the most flexible multi-tranche collateral plans in Canada, allowing multiple fixed and variable segments alongside a HELOC. BMO Homeowner ReadiLine is also strong — compare the written mortgage rate and HELOC spread on both.",
      },
      {
        question: "Does BMO or Scotiabank offer a longer mortgage rate hold?",
        answer:
          "BMO is known for offering up to a 130-day rate guarantee on eligible applications, longer than most Big 6 competitors' standard 90-to-120-day holds. Confirm exact hold terms in writing for your chosen rate.",
      },
      {
        question: "Can a broker get me both BMO and Scotiabank mortgages?",
        answer:
          "Independent mortgage brokers have direct access to Scotiabank, whereas BMO primarily originates through its own branches and specialists. Pairing a broker quote with a direct BMO specialist quote ensures you see both banks' best offers.",
      },
      {
        question: "How do prepayment rules compare between BMO and Scotiabank?",
        answer:
          "Both banks offer annual lump-sum and payment-increase privileges on standard closed fixed mortgages, with BMO's full-feature mortgages known for high lump-sum limits and Scotiabank featuring Match-a-Payment options. Confirm exact limits on your commitment.",
      },
    ],
  },
  {
    slug: "cibc-vs-scotiabank",
    leftSlug: "cibc",
    rightSlug: "scotiabank",
    h1: "CIBC vs Scotiabank Mortgage Rates",
    title: "CIBC vs Scotiabank Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare CIBC vs Scotiabank mortgages in Canada: Home Power Plan vs Scotia STEP, variable mechanics, and live 5-year rates.",
    keywords:
      "CIBC vs Scotiabank mortgage, Scotiabank vs CIBC mortgage rates, CIBC Home Power Plan vs Scotia STEP, Big 5 mortgages",
    intro:
      "CIBC and Scotiabank both serve millions of Canadian homeowners with full-menu fixed terms, variable products, and readvanceable HELOC bundles. The main structural forks are CIBC Home Power Plan vs Scotia STEP, direct advisor vs broker-channel access, and how each bank's variable mortgage responds when prime moves. Compare today's live rates below.",
    framework: [
      {
        heading: "Home Power Plan vs Scotia STEP",
        body: "Both products combine amortized mortgages with revolving HELOC capacity under a collateral charge. Compare setup fees, appraisal coverage, HELOC prime spreads, and how cleanly you can split balances across fixed and variable terms.",
      },
      {
        heading: "Adjustable vs static variable payments",
        body: "Scotiabank adjusts variable payments immediately when prime moves to protect your amortization timeline. CIBC's variable structure should be confirmed in writing for static vs adjustable mechanics and conversion terms.",
      },
      {
        heading: "Direct cash-back vs broker-channel competition",
        body: "CIBC frequently promotes cash-back offers through its direct advisor channel, while Scotiabank competes heavily in the independent broker channel. Calculate net 5-year interest plus fees on both quotes rather than focusing on upfront cash alone.",
      },
      {
        heading: "Benchmark both against monolines",
        body: "Both banks use Big 6 posted-rate IRD formulas on closed fixed mortgages. Before signing, verify whether a fair-penalty monoline quote beats both banks' net 5-year cost.",
      },
    ],
    extraFaqs: [
      {
        question: "Which HELOC bundle is better: CIBC Home Power Plan or Scotia STEP?",
        answer:
          "Both unlock readvanceable home equity as you pay down principal. Scotia STEP excels at splitting balances across multiple term products and lines of credit; CIBC Home Power Plan integrates seamlessly for existing CIBC clients. Compare written mortgage and HELOC rates on both.",
      },
      {
        question: "How do CIBC and Scotiabank variable mortgages differ?",
        answer:
          "Scotiabank offers adjustable-payment variables where your monthly payment moves immediately with prime so your amortization stays intact. Confirm CIBC's current static vs adjustable payment behavior and fixed-conversion privileges on your quote.",
      },
      {
        question: "Can I get CIBC and Scotiabank quotes through a mortgage broker?",
        answer:
          "Scotiabank is a major independent broker-channel lender, while CIBC originates directly through its branches and mobile mortgage advisors. Shopping a broker Scotiabank quote against a direct CIBC advisor quote is a smart move.",
      },
      {
        question: "Is it expensive to break a fixed mortgage at CIBC or Scotiabank?",
        answer:
          "Yes — both banks use Big 6 posted-rate IRD calculations for closed fixed mortgages, which can produce substantially higher penalties than monoline lenders if interest rates decline during your term.",
      },
    ],
  },

  // ── 14 High-Intent Digital, Monoline, Credit Union & Specialist Matchups ──
  {
    slug: "wealthsimple-vs-rbc",
    leftSlug: "wealthsimple",
    rightSlug: "rbc",
    h1: "Wealthsimple vs RBC Mortgage Rates",
    title: "Wealthsimple vs RBC Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare Wealthsimple Mortgage vs RBC Royal Bank in Canada: digital brokerage perks vs RBC Homeline Plan, and live 5-year rates.",
    keywords:
      "Wealthsimple vs RBC mortgage, RBC vs Wealthsimple mortgage rates, Wealthsimple mortgage review vs Big 5, digital vs bank mortgage Canada",
    intro:
      "Wealthsimple vs RBC pits Canada's fastest-growing digital wealth platform against Canada's largest mortgage bank. Wealthsimple operates as an online brokerage matching borrowers with funding partners and client perks; RBC originates directly with nationwide branches and the RBC Homeline Plan. Compare today's live rates below to see whether digital pricing or Big 6 structure wins for your file.",
    framework: [
      {
        heading: "Brokerage partner vs direct Big 6 balance sheet",
        body: "Wealthsimple Mortgage Services Inc. brokers your file to partner lenders rather than funding on its own balance sheet. RBC funds and services your mortgage directly, giving you branch access and Homeline Plan integration.",
      },
      {
        heading: "Check provincial and property eligibility",
        body: "Wealthsimple's mortgage brokerage does not cover Quebec and focuses on clean residential files. RBC lends nationwide across all provinces, complex properties, and multi-segment HELOC needs.",
      },
      {
        heading: "Compare break penalties carefully",
        body: "Partner monoline lenders accessed through digital brokerages frequently use fairer discounted-rate IRD formulas than RBC's posted-rate IRD. Always ask Wealthsimple which funding lender will hold title and review that lender's penalty sheet.",
      },
      {
        heading: "Use the digital quote to test RBC retention",
        body: "Even if you prefer staying at RBC for banking convenience, bringing a written Wealthsimple quote to an RBC mortgage specialist often narrows or eliminates the rate spread.",
      },
    ],
    extraFaqs: [
      {
        question: "Is Wealthsimple a real mortgage lender like RBC?",
        answer:
          "No — Wealthsimple Mortgage Services Inc. is a licensed digital brokerage that connects borrowers with funding partners. RBC is a Schedule I bank that originates, funds, and services your mortgage directly.",
      },
      {
        question: "Does Wealthsimple beat RBC on break penalties?",
        answer:
          "Often yes, when Wealthsimple places your mortgage with a monoline funding partner that calculates IRD using discounted rates instead of Big 6 posted rates. Always verify the exact funding lender's penalty formula before signing.",
      },
      {
        question: "Can Quebec borrowers choose Wealthsimple over RBC?",
        answer:
          "Wealthsimple's mortgage brokerage excludes Quebec. Quebec buyers and renewers should compare RBC against Quebec-active digital lenders like nesto, Desjardins, National Bank, or broker-channel monolines.",
      },
      {
        question: "When is RBC worth paying slightly more than Wealthsimple?",
        answer:
          "RBC can make sense if you specifically need the RBC Homeline Plan readvanceable HELOC, complex self-employed or non-standard underwriting, or if an RBC specialist matches the digital quote after seeing it in writing.",
      },
    ],
  },
  {
    slug: "wealthsimple-vs-bmo",
    leftSlug: "wealthsimple",
    rightSlug: "bmo",
    h1: "Wealthsimple vs BMO Mortgage Rates",
    title: "Wealthsimple vs BMO Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare Wealthsimple Mortgage vs BMO in Canada: online brokerage rates vs BMO rate holds & ReadiLine, plus live 5-year rates.",
    keywords:
      "Wealthsimple vs BMO mortgage, BMO vs Wealthsimple mortgage rates, digital broker vs BMO mortgage Canada",
    intro:
      "Comparing Wealthsimple Mortgage against BMO weighs a sleek, online-first brokerage model against a Big 5 bank known for extended pre-approval rate holds, generous lump-sum prepayments, and the BMO Homeowner ReadiLine. Use today's live rate feed below to benchmark both lenders on identical insurance labels.",
    framework: [
      {
        heading: "Online brokerage speed vs 130-day branch rate hold",
        body: "Wealthsimple streamlines document uploads and pairs sharp partner rates with client perks. BMO counters with one of Canada's longest standard rate guarantees, useful if your closing is several months away.",
      },
      {
        heading: "Prepayment and penalty trade-offs",
        body: "BMO's full-feature closed mortgages offer strong annual prepayment caps but carry Big 6 posted-rate IRD break risk. Confirm both the prepayment cap and penalty formula of the underlying Wealthsimple partner lender.",
      },
      {
        heading: "Do you need a ReadiLine HELOC?",
        body: "If you want readvanceable equity access integrated with branch banking, BMO's Homeowner ReadiLine is built for that. If you just want the lowest 5-year rate on an insured purchase or straight switch, Wealthsimple's digital quote is tough to ignore.",
      },
      {
        heading: "Verify uninsured availability",
        body: "Digital brokerages often shine brightest on insured (<20% down) and insurable files. If you are putting 20%+ down or refinancing, verify Wealthsimple's written uninsured offer directly against BMO's negotiated special.",
      },
    ],
    extraFaqs: [
      {
        question: "Is Wealthsimple cheaper than BMO for a 5-year mortgage?",
        answer:
          "Check the live table above for today's published insured and uninsured rates. Digital brokerages like Wealthsimple often lead on headline insured specials, while BMO's negotiated branch specials can close the gap on larger uninsured files.",
      },
      {
        question: "How does BMO's rate hold compare to Wealthsimple?",
        answer:
          "BMO is known for offering up to a 130-day rate guarantee on eligible pre-approvals, while partner-lender rate holds through digital brokerages are typically 90 to 120 days. Confirm exact expiry dates before making an offer.",
      },
      {
        question: "Does Wealthsimple offer a HELOC like BMO Homeowner ReadiLine?",
        answer:
          "Wealthsimple focuses primarily on straightforward residential mortgages through partner lenders rather than a proprietary branch HELOC bundle. If a readvanceable credit line is essential, compare BMO ReadiLine with other Big 6 plans.",
      },
      {
        question: "Can I use a Wealthsimple quote to negotiate with BMO?",
        answer:
          "Yes. Bringing a written rate quote from Wealthsimple (or another digital broker) to a BMO mortgage specialist is one of the fastest ways to unlock BMO's discretionary rate-matching desk.",
      },
    ],
  },
  {
    slug: "nesto-vs-truenorth",
    leftSlug: "nesto",
    rightSlug: "truenorth",
    h1: "nesto vs True North Mortgage Rates",
    title: "nesto vs True North Mortgage Canada | Compare",
    seoDescription:
      "Compare nesto vs True North Mortgage in Canada: direct digital lender vs high-volume broker & THINK Financial, plus live 5-year rates.",
    keywords:
      "nesto vs True North Mortgage, True North vs nesto rates, best online mortgage lender Canada, digital mortgage comparison",
    intro:
      "nesto vs True North Mortgage is the premier head-to-head between two of Canada's sharpest rate-focused mortgage platforms. Both rely on salaried advisors and aggressive rate pricing — yet their business models differ: nesto originates directly as a digital lender, while True North combines a high-volume multi-lender brokerage with its in-house THINK Financial lender. Compare live rates below.",
    framework: [
      {
        heading: "Direct lender vs multi-lender brokerage + THINK Financial",
        body: "nesto underwrites and funds directly online. True North can place your file with its own THINK Financial line or shop external banks and monolines — useful if your income, property, or refinance profile needs flexible lender matching.",
      },
      {
        heading: "Inspect restricted vs full-feature rate clauses",
        body: "Both brands advertise ultra-low headline rates that sometimes include bona-fide sale clauses, tighter closing windows, or lower prepayment caps. Always request both the lowest promotional rate and the full-feature option side by side.",
      },
      {
        heading: "Service model: 100% digital vs storefronts + phone",
        body: "nesto is built around a clean, fully digital portal. True North offers digital and phone support plus physical storefront locations in major Canadian cities for borrowers who like talking in person.",
      },
      {
        heading: "Compare renewal and penalty protection",
        body: "Ask both advisors for a written breakdown of prepayment privileges, portability windows, and exact IRD break-penalty math before picking the lower rate.",
      },
    ],
    extraFaqs: [
      {
        question: "What is the main difference between nesto and True North Mortgage?",
        answer:
          "nesto operates as a direct digital mortgage lender originating online, while True North Mortgage is a high-volume brokerage with access to multiple external lenders plus its own in-house THINK Financial mortgage line.",
      },
      {
        question: "Do nesto and True North pay commissions to their advisors?",
        answer:
          "Both platforms emphasize salaried mortgage specialists rather than traditional commission-only sales structures, designed to keep recommendations aligned with borrower cost rather than lender kickbacks.",
      },
      {
        question: "Are there hidden strings attached to their lowest advertised rates?",
        answer:
          "Not hidden, but important to read: the sharpest promotional rates at low-rate lenders and brokers frequently require quick closings, insured (<20% down) status, or restricted terms such as bona-fide sale clauses. Always confirm whether your quote is full-feature or restricted.",
      },
      {
        question: "Which is better for a Quebec mortgage: nesto or True North?",
        answer:
          "Both serve major Canadian markets including Quebec, though product availability can differ by province and funding partner. Confirm provincial coverage and French/English servicing directly on your pre-approval.",
      },
    ],
  },
  {
    slug: "nesto-vs-butlermortgage",
    leftSlug: "nesto",
    rightSlug: "butlermortgage",
    h1: "nesto vs Butler Mortgage Rates",
    title: "nesto vs Butler Mortgage Canada | Compare",
    seoDescription:
      "Compare nesto vs Butler Mortgage in Canada: direct online lender vs high-volume discount broker, fine print, and live 5-year rates.",
    keywords:
      "nesto vs Butler Mortgage, Butler Mortgage vs nesto rates, lowest mortgage rates Canada, online lender vs broker",
    intro:
      "nesto and Butler Mortgage consistently appear near the very bottom of Canadian mortgage rate tables. nesto achieves sharp pricing as a direct digital lender with salaried advisors; Butler Mortgage uses high-volume broker rate buy-downs across multiple monoline lenders and broker-channel banks. Compare today's live rates and structural differences below.",
    framework: [
      {
        heading: "Single direct lender vs multi-lender rate buy-down",
        body: "nesto delivers a unified digital application and direct underwriting. Butler Mortgage shops your file across dozens of lenders and often buys down the contract rate using brokerage volume — ideal if you want multi-lender options on one credit pull.",
      },
      {
        heading: "Compare full-feature vs no-frills terms",
        body: "Ultra-low rates at either platform can come with tighter prepayment limits, shorter closing windows, or bona-fide sale restrictions. Ask for the exact cost to upgrade to a full-feature, portable mortgage before signing.",
      },
      {
        heading: "Complex files and refinances",
        body: "If you are self-employed, buying an investment property, or refinancing above 65% LTV, a multi-lender brokerage like Butler can pivot between lenders more easily than a single direct lender.",
      },
      {
        heading: "Confirm who services your mortgage after closing",
        body: "With a brokerage like Butler, your day-to-day payments, portal, and renewal notices come from the underlying funding lender (such as a monoline or bank). Ask who that lender is upfront and check their IRD penalty policy.",
      },
    ],
    extraFaqs: [
      {
        question: "Is nesto or Butler Mortgage better for getting the lowest rate?",
        answer:
          "Check the live table above — they frequently trade the lead by a few basis points depending on insured vs uninsured status and 3-year vs 5-year terms. Getting written quotes from both takes minutes and confirms who wins for your exact closing date.",
      },
      {
        question: "How is Butler Mortgage able to advertise rates below the Big 5?",
        answer:
          "High-volume Canadian brokerages like Butler Mortgage access wholesale monoline and broker-channel bank pricing and can apply volume rate buy-downs to reduce the borrower's contract rate.",
      },
      {
        question: "Does nesto or Butler Mortgage handle the mortgage after funding?",
        answer:
          "nesto originates directly as a digital lender, whereas Butler Mortgage is a brokerage that places your mortgage with a third-party funding lender (such as a monoline lender or partner bank) that services your account post-closing.",
      },
      {
        question: "What fine print should I check before signing a rock-bottom rate?",
        answer:
          "Verify four items in writing: whether there is a bona-fide sale clause restricting early refinances, the IRD break-penalty formula, annual prepayment limits, and the maximum closing window required for the promotional rate.",
      },
    ],
  },
  {
    slug: "truenorth-vs-td",
    leftSlug: "truenorth",
    rightSlug: "td",
    h1: "True North Mortgage vs TD Rates",
    title: "True North Mortgage vs TD Rates Canada | Compare",
    seoDescription:
      "Compare True North Mortgage vs TD Canada Trust: broker rate buy-downs & THINK Financial vs TD FlexLine, plus live 5-year rates.",
    keywords:
      "True North Mortgage vs TD, TD vs True North mortgage rates, broker vs Big 5 bank mortgage Canada",
    intro:
      "True North Mortgage vs TD is a textbook broker-vs-Big-5 comparison. True North shops multiple lenders (plus its in-house THINK Financial line) to deliver discounted headline rates without branch overhead; TD counters with nationwide extended-hour branches, the TD Home Equity FlexLine, and static-payment variable mortgages. Compare live rates below.",
    framework: [
      {
        heading: "Headline rate vs FlexLine ecosystem",
        body: "True North frequently undercuts TD's published specials on insured purchases and clean renewals. TD wins when you specifically want the TD FlexLine collateral HELOC or consolidated retail banking.",
      },
      {
        heading: "Standard charge vs TD collateral charge",
        body: "Monoline mortgages originated through True North typically register a standard charge, keeping renewal switches simple and low-cost. TD registers a collateral charge by default, which streamlines future borrowing at TD but adds legal friction if you leave.",
      },
      {
        heading: "IRD break penalty difference",
        body: "If you break a closed fixed mortgage early, TD's Big 6 posted-rate IRD can cost dramatically more than a fair-penalty monoline mortgage arranged through True North.",
      },
      {
        heading: "Can True North quote TD too?",
        body: "Because TD participates in the broker channel, ask your advisor to compare both monoline options and TD side by side so you see the exact dollar spread over five years.",
      },
    ],
    extraFaqs: [
      {
        question: "Why is True North Mortgage often cheaper than TD's posted rates?",
        answer:
          "True North operates as a high-volume brokerage and THINK Financial originator without retail bank branch overhead, passing wholesale monoline pricing and rate buy-downs directly to borrowers.",
      },
      {
        question: "Does TD have higher break penalties than True North's monoline lenders?",
        answer:
          "Usually yes on closed fixed terms. TD calculates IRD off Big 6 posted rates, whereas most monoline lenders use discounted comparison rates — often producing a much lower penalty if you sell or refinance early.",
      },
      {
        question: "When should I choose TD over True North Mortgage?",
        answer:
          "Choose TD if you specifically want a TD Home Equity FlexLine readvanceable HELOC, prefer a static-payment variable mortgage, or negotiate a TD retention special that matches True North's written quote.",
      },
      {
        question: "Is it safe to get a mortgage through True North instead of a Big 5 bank?",
        answer:
          "Yes. Mortgages arranged through True North are funded by regulated Canadian lenders (including THINK Financial, monolines, and partner banks) under standard Canadian mortgage law — the lender lends you money, not the other way around.",
      },
    ],
  },
  {
    slug: "truenorth-vs-rbc",
    leftSlug: "truenorth",
    rightSlug: "rbc",
    h1: "True North Mortgage vs RBC Rates",
    title: "True North Mortgage vs RBC Rates Canada | Compare",
    seoDescription:
      "Compare True North Mortgage vs RBC Royal Bank: brokered monoline specials vs RBC Homeline Plan, break penalties, and live 5-year rates.",
    keywords:
      "True North Mortgage vs RBC, RBC vs True North mortgage rates, THINK Financial vs RBC mortgage Canada",
    intro:
      "Comparing True North Mortgage against RBC puts a high-volume discount brokerage (with its own THINK Financial lender) directly against Canada's largest direct-only mortgage bank. Because RBC does not participate in the external broker channel, comparing both requires checking True North's live broker specials against a direct RBC quote. Review today's rates below.",
    framework: [
      {
        heading: "No broker overlap means two separate quotes",
        body: "True North cannot broker RBC mortgages because RBC is direct-only. Pulling a live quote from True North first gives you a concrete benchmark to hand an RBC mortgage specialist.",
      },
      {
        heading: "Fair-penalty monoline vs Big 6 posted IRD",
        body: "Closed fixed break penalties at RBC use Big 6 posted-rate IRD math. Monoline options through True North typically calculate IRD on discounted rates, offering meaningful downside protection if plans change mid-term.",
      },
      {
        heading: "Homeline Plan vs pure rate savings",
        body: "If you need RBC's Homeline Plan HELOC or Double-Up payment convenience, RBC has clear structural appeal. If your sole goal is minimizing 5-year interest on a clean purchase or renewal, True North often leads.",
      },
      {
        heading: "Check restricted-rate fine print",
        body: "Compare a full-feature True North quote (portable, solid prepayment limits, no bona-fide sale clause) against RBC's negotiated special so you compare equal product quality.",
      },
    ],
    extraFaqs: [
      {
        question: "Can True North Mortgage get me an RBC mortgage?",
        answer:
          "No. RBC only originates mortgages directly through its own branches and mobile specialists. To compare both properly, get a quote from True North and a separate written quote directly from RBC.",
      },
      {
        question: "How much can I save with True North vs RBC on a 5-year fixed?",
        answer:
          "Check today's spread in the live rate table above, then plug both rates into our mortgage payment calculator. Even a small rate difference compounds into thousands of dollars over a 5-year term — before factoring in lower monoline IRD break penalties.",
      },
      {
        question: "Will RBC match a written True North Mortgage quote?",
        answer:
          "RBC specialists can often submit competing written offers for discretionary rate exceptions, especially for existing clients with strong equity. They may not match restricted no-frills rates, but full-feature written quotes give you real leverage.",
      },
      {
        question: "Does True North offer a HELOC like RBC Homeline?",
        answer:
          "True North can broker partner-lender HELOC products, though RBC Homeline remains one of Canada's most seamless all-in-one bank mortgage-plus-HELOC bundles if you want everything inside one retail bank.",
      },
    ],
  },
  {
    slug: "vancity-vs-coastcapital",
    leftSlug: "vancity",
    rightSlug: "coastcapital",
    h1: "Vancity vs Coast Capital Mortgage Rates",
    title: "Vancity vs Coast Capital Mortgages BC | Compare",
    seoDescription:
      "Compare Vancity vs Coast Capital Savings mortgages in BC: Mixer Mortgage vs federal credit union portability, plus live 5-year rates.",
    keywords:
      "Vancity vs Coast Capital mortgage, Coast Capital vs Vancity rates, best BC credit union mortgage, Vancouver mortgage rates",
    intro:
      "Vancity and Coast Capital Savings are British Columbia's two flagship credit unions — and a natural comparison for homebuyers and renewers in Metro Vancouver, the Fraser Valley, and Vancouver Island. Vancity stands out for its Mixer Mortgage and community-focused BC programs, while Coast Capital's federal credit union charter adds nationwide portability alongside deep BC roots. Compare their live rates below.",
    framework: [
      {
        heading: "Provincial vs federal credit union portability",
        body: "Vancity is provincially regulated in BC, serving Metro Vancouver, the Fraser Valley, Victoria, and Squamish. Coast Capital is a federal credit union, giving borrowers added flexibility if a job move takes them outside British Columbia.",
      },
      {
        heading: "Vancity Mixer Mortgage vs standard fixed/variable",
        body: "Vancity's Mixer Mortgage lets you split your mortgage into both fixed and variable portions to hedge Bank of Canada moves. Compare that against Coast Capital's standalone fixed, variable, and HELOC offerings.",
      },
      {
        heading: "BC property underwriting nuance",
        body: "Both institutions deeply understand Lower Mainland strata depreciation reports, laneway homes, leasehold properties, and high-value Vancouver mortgages — an edge over out-of-province lenders unfamiliar with BC titles.",
      },
      {
        heading: "Benchmark BC credit unions against national brokers",
        body: "Credit unions often beat Big 6 posted sheets, yet national monoline brokers can still undercut both on standard insured deals. Pull a BC rate-hub check before signing your renewal.",
      },
    ],
    extraFaqs: [
      {
        question: "Which BC credit union has lower mortgage rates: Vancity or Coast Capital?",
        answer:
          "Use the live 5-year fixed and variable table above for today's published rates. Both credit unions update promotional specials frequently and may offer relationship pricing for active members.",
      },
      {
        question: "What is the biggest structural difference between Vancity and Coast Capital?",
        answer:
          "Coast Capital is a federally regulated credit union with nationwide reach, whereas Vancity is a BC-regulated community credit union focused on Metro Vancouver, the Fraser Valley, Victoria, and Squamish.",
      },
      {
        question: "What is Vancity's Mixer Mortgage?",
        answer:
          "The Mixer Mortgage lets borrowers split a single mortgage balance between a fixed-rate portion and a variable-rate portion — combining partial payment stability with exposure to prime-rate drops.",
      },
      {
        question: "Do Vancity and Coast Capital handle Vancouver strata and leasehold properties?",
        answer:
          "Yes — both credit unions have extensive local BC underwriting experience with strata corporations, townhouses, and specialized Metro Vancouver property types. Confirm specific leasehold or co-op rules directly with an advisor.",
      },
    ],
  },
  {
    slug: "meridian-vs-td",
    leftSlug: "meridian",
    rightSlug: "td",
    h1: "Meridian vs TD Mortgage Rates",
    title: "Meridian vs TD Mortgage Rates Ontario | Compare",
    seoDescription:
      "Compare Meridian Credit Union vs TD mortgages in Ontario: Flex Line vs TD FlexLine, IRD break penalties, and live 5-year rates.",
    keywords:
      "Meridian vs TD mortgage, TD vs Meridian mortgage rates, Ontario credit union vs Big 5 mortgage, Meridian Flex Line vs TD FlexLine",
    intro:
      "For Ontario buyers and renewers, Meridian Credit Union vs TD is one of the highest-value comparisons on the market. Meridian is Ontario's largest credit union with aggressive specials, local Ontario underwriting, and the Flex Line Mortgage; TD brings national scale, extended branch hours, static-payment variables, and the TD Home Equity FlexLine. Compare today's live rates below.",
    framework: [
      {
        heading: "Meridian Flex Line vs TD FlexLine",
        body: "Both institutions offer readvanceable mortgage-plus-HELOC bundles. Compare the written mortgage tranche rate, the revolving line spread above prime, and legal/appraisal incentives on switches.",
      },
      {
        heading: "Ontario-only footprint vs nationwide portability",
        body: "Meridian lends in Ontario — ideal if you plan to stay in the province, though you cannot port a Meridian mortgage to Alberta or BC. TD lets you port nationwide across Canada.",
      },
      {
        heading: "IRD break penalty math",
        body: "TD uses Big 6 posted-rate IRD formulas on closed fixed mortgages, which can result in hefty penalties if you break mid-term. Always compare Meridian's current IRD calculation sheet side by side before locking a 5-year fixed.",
      },
      {
        heading: "Prepayment flexibility",
        body: "Meridian is well regarded for generous annual lump-sum and payment-increase allowances on standard closed mortgages, making it a favourite for Ontario households aggressively paying down principal.",
      },
    ],
    extraFaqs: [
      {
        question: "Is Meridian Credit Union cheaper than TD for Ontario mortgages?",
        answer:
          "Check today's live 5-year insured and uninsured rates above. Meridian frequently undercuts Big 6 published specials in Ontario, though TD's broker-channel and branch retention specials can close the gap when you negotiate.",
      },
      {
        question: "How does Meridian Flex Line compare to TD Home Equity FlexLine?",
        answer:
          "Both combine a mortgage with a readvanceable HELOC whose borrowing limit grows as you pay down principal. Compare the contract mortgage rate, HELOC prime spread, and switch fee coverage to see which costs less over five years.",
      },
      {
        question: "Can I get a Meridian mortgage outside Ontario?",
        answer:
          "Meridian Credit Union's mortgage lending is focused on Ontario properties. If there is a chance you will move out of province and want to port your mortgage mid-term, TD offers nationwide portability.",
      },
      {
        question: "Are Meridian's mortgage break penalties lower than TD's?",
        answer:
          "Credit unions like Meridian often use more transparent IRD benchmarks than Big 6 banks' inflated posted rates, though exact formulas vary by product. Ask both Meridian and TD for a sample mid-term penalty calculation in writing.",
      },
    ],
  },
  {
    slug: "meridian-vs-rbc",
    leftSlug: "meridian",
    rightSlug: "rbc",
    h1: "Meridian vs RBC Mortgage Rates",
    title: "Meridian vs RBC Mortgage Rates Ontario | Compare",
    seoDescription:
      "Compare Meridian Credit Union vs RBC mortgages in Ontario: Flex Line vs Homeline Plan, prepayments, and live 5-year rates.",
    keywords:
      "Meridian vs RBC mortgage, RBC vs Meridian mortgage rates, Meridian Flex Line vs RBC Homeline, Ontario mortgage comparison",
    intro:
      "Ontario homeowners weighing a credit union against Canada's largest bank frequently land on Meridian vs RBC. Meridian brings competitive Ontario pricing, generous lump-sum prepayment limits, and broker/branch access; RBC counters with nationwide portability, Double-Up payments, and the RBC Homeline Plan. Compare today's live rates below.",
    framework: [
      {
        heading: "Meridian Flex Line vs RBC Homeline Plan",
        body: "Both products pair fixed or variable mortgage tranches with readvanceable HELOC capacity. Compare written mortgage rates, HELOC prime spreads, and collateral switch costs before committing.",
      },
      {
        heading: "Ontario credit union pricing vs Big 6 retention",
        body: "Meridian regularly advertises sharper Ontario specials than RBC's public sheets. If you already bank at RBC, bring Meridian's written quote to your RBC specialist to see if they will match.",
      },
      {
        heading: "Prepayment privileges and penalties",
        body: "Meridian emphasizes high annual lump-sum caps; RBC highlights its Double-Up payment feature. Confirm exact closed fixed IRD penalty rules at both institutions if you might sell or refinance before maturity.",
      },
      {
        heading: "Portability if you leave Ontario",
        body: "RBC lets you port an eligible mortgage anywhere in Canada, while Meridian's footprint is concentrated in Ontario. Factor relocation plans into your term length choice.",
      },
    ],
    extraFaqs: [
      {
        question: "Does Meridian or RBC offer better 5-year fixed rates in Ontario?",
        answer:
          "Review the live table above for today's published insured and uninsured rates. Meridian often posts lower upfront specials in Ontario, while RBC relies more on discretionary branch discounts for existing clients.",
      },
      {
        question: "Which HELOC bundle is better: Meridian Flex Line or RBC Homeline?",
        answer:
          "RBC Homeline offers nationwide portability and tight integration with RBC banking; Meridian Flex Line pairs competitive Ontario rates with credit union service. Compare total mortgage plus HELOC cost on paper.",
      },
      {
        question: "Can a mortgage broker quote both Meridian and RBC?",
        answer:
          "Meridian partners with Ontario mortgage brokers in addition to its branch network, whereas RBC is direct-only. You will need a direct RBC quote to compare alongside a brokered or direct Meridian offer.",
      },
      {
        question: "How do Meridian and RBC prepayment options compare?",
        answer:
          "Meridian's standard closed mortgages are known for strong annual lump-sum and payment-increase allowances, while RBC stands out for its Double-Up payment feature. Verify exact limits on your mortgage commitment.",
      },
    ],
  },
  {
    slug: "atb-vs-rbc",
    leftSlug: "atb",
    rightSlug: "rbc",
    h1: "ATB Financial vs RBC Mortgage Rates",
    title: "ATB Financial vs RBC Mortgages Alberta | Compare",
    seoDescription:
      "Compare ATB Financial vs RBC mortgages in Alberta: local Calgary & Edmonton underwriting vs RBC Homeline Plan, plus live 5-year rates.",
    keywords:
      "ATB vs RBC mortgage, RBC vs ATB mortgage rates, best Alberta mortgage lender, Calgary Edmonton mortgage comparison",
    intro:
      "In Calgary, Edmonton, and across Alberta, ATB Financial vs RBC is the quintessential local-institution vs Big-5 showdown. ATB knows Alberta's housing market, rural acreages, and energy-sector compensation inside out; RBC offers nationwide portability, the RBC Homeline Plan, and direct mobile specialists. Compare today's live 5-year rates below.",
    framework: [
      {
        heading: "Alberta local underwriting vs national bank scale",
        body: "ATB Financial lends exclusively in Alberta and is comfortable underwriting rural acreages, small-town properties, and Alberta contractor or energy-sector income structures that national banks sometimes scrutinize more heavily.",
      },
      {
        heading: "Portability if work moves you out of Alberta",
        body: "Because ATB lends solely within Alberta, you cannot port an ATB mortgage to BC or Ontario mid-term. RBC supports coast-to-coast portability across Canada.",
      },
      {
        heading: "Compare Alberta specials against broker monolines",
        body: "Alberta has zero provincial land transfer tax, making switching lenders at renewal particularly affordable. Always benchmark both ATB and RBC against national broker-channel rates on our Alberta hub.",
      },
      {
        heading: "HELOC and collateral charge rules",
        body: "Compare ATB's Access Mortgage / HELOC options against RBC's Homeline Plan on both the mortgage tranche rate and the revolving credit line spread.",
      },
    ],
    extraFaqs: [
      {
        question: "Is ATB Financial cheaper than RBC in Alberta?",
        answer:
          "Check today's live 5-year fixed and variable rates in the table above. Both ATB and RBC run competitive Alberta specials, and getting written quotes from both is an easy way to negotiate a sharper renewal or purchase rate.",
      },
      {
        question: "Why do many Alberta buyers choose ATB Financial over a Big 5 bank?",
        answer:
          "ATB is an Alberta Crown corporation with deep local familiarity with Calgary, Edmonton, and rural Alberta properties — including acreages and energy-sector income profiles — plus province-wide branch support.",
      },
      {
        question: "Can I port my ATB Financial mortgage if I move out of Alberta?",
        answer:
          "No — ATB lends strictly within Alberta. If there is a strong likelihood you will relocate to another province during your term, a national lender like RBC or a national monoline preserves portability.",
      },
      {
        question: "Does switching lenders in Alberta at renewal cost a lot?",
        answer:
          "Alberta does not charge a provincial land transfer tax (only modest title/mortgage registration fees), so switching from ATB to RBC — or vice versa — at maturity is typically cheaper than in Ontario or BC.",
      },
    ],
  },
  {
    slug: "firstnational-vs-td",
    leftSlug: "firstnational",
    rightSlug: "td",
    h1: "First National vs TD Mortgage Rates",
    title: "First National vs TD Mortgage Canada | Compare",
    seoDescription:
      "Compare First National vs TD mortgages in Canada: fair monoline IRD break penalties & standard charge vs TD FlexLine, plus live 5-year rates.",
    keywords:
      "First National vs TD mortgage, TD vs First National rates, monoline vs Big 5 bank mortgage, fair penalty mortgage Canada",
    intro:
      "First National vs TD is the cleanest side-by-side of Canada's largest non-bank monoline lender against a powerhouse Big 5 bank. Both are widely available through independent Canadian mortgage brokers, making this comparison come down to three core trade-offs: fair monoline IRD break penalties vs Big 6 posted-rate IRD, standard vs collateral charge registration, and whether you need a TD FlexLine HELOC.",
    framework: [
      {
        heading: "Fair monoline IRD vs Big 6 posted-rate IRD",
        body: "This is First National's signature advantage. If you break a closed 5-year fixed mortgage early, First National calculates IRD using discounted comparison rates rather than inflated Big 6 posted rates — potentially saving thousands compared to TD.",
      },
      {
        heading: "Standard charge vs TD collateral charge",
        body: "First National registers a standard mortgage charge, making renewal switches fast and low-cost. TD registers a collateral charge by default, which is helpful if you plan to tap equity via FlexLine but adds legal discharge steps if you leave.",
      },
      {
        heading: "No HELOC bundle vs TD FlexLine",
        body: "First National focuses purely on residential mortgages (no chequing accounts or readvanceable HELOC bundles). If you want an integrated credit line and branch access, TD FlexLine clearly wins on structure.",
      },
      {
        heading: "Compare both through one broker application",
        body: "Since both First National and TD fund through accredited Canadian mortgage brokers, one broker can pull live rates, prepayment caps, and penalty estimates for both lenders simultaneously.",
      },
    ],
    extraFaqs: [
      {
        question: "Why do Canadian mortgage brokers recommend First National over TD?",
        answer:
          "Brokers frequently favour First National for borrowers who do not need a HELOC because First National combines sharp insured and insurable rates with a standard charge and a much fairer discounted-rate IRD break penalty than Big 6 banks.",
      },
      {
        question: "Is First National Financial a safe lender compared to TD?",
        answer:
          "Yes. First National is Canada's largest non-bank mortgage originator and servicer, managing hundreds of billions in mortgages. Remember that in a mortgage, the lender is advancing funds to you — your legal protections and contract rate are fixed by your mortgage agreement.",
      },
      {
        question: "Can I walk into a First National branch like TD?",
        answer:
          "No. First National has no retail branches and originates exclusively through licensed Canadian mortgage brokers, managing ongoing accounts through its online My Mortgage portal and phone support.",
      },
      {
        question: "When is TD the better choice over First National?",
        answer:
          "TD is the stronger pick if you want the TD Home Equity FlexLine readvanceable HELOC, prefer a static-payment variable mortgage, value in-person branch service, or secure a TD rate that beats First National with low risk of breaking early.",
      },
    ],
  },
  {
    slug: "rfa-vs-firstnational",
    leftSlug: "rfa",
    rightSlug: "firstnational",
    h1: "RFA vs First National Mortgage Rates",
    title: "RFA vs First National Mortgage Canada | Compare",
    seoDescription:
      "Compare RFA vs First National mortgages in Canada: two top broker-channel lenders on 5-year fixed & variable rates, IRD penalties, and portals.",
    keywords:
      "RFA vs First National mortgage, First National vs RFA rates, best monoline lender Canada, broker mortgage comparison",
    intro:
      "RFA and First National are two of Canada's most prominent broker-channel mortgage lenders. Both skip retail branch networks to focus on competitive insured, insurable, and uninsured residential mortgages, standard mortgage charges, and fair-penalty positioning relative to Big 6 banks. Compare today's live 5-year rates and borrower servicing details below.",
    framework: [
      {
        heading: "Schedule I bank vs Canada's largest monoline",
        body: "RFA operates as a federally regulated Schedule I bank (having acquired Street Capital's mortgage platform), while First National is Canada's largest non-bank monoline lender. For borrowers, both deliver broker-only origination and standard-charge mortgages.",
      },
      {
        heading: "Confirm full-feature vs restricted products",
        body: "Both lenders offer full-feature mortgages alongside sharper rate-special products that may tighten closing timelines or prepayment limits. Confirm prepayment percentages, portability, and bona-fide sale rules in writing.",
      },
      {
        heading: "Compare IRD penalty policies carefully",
        body: "First National is widely benchmarked as the gold standard for fair monoline IRD calculations. Confirm RFA's exact IRD formula for your specific product tier so you know your break cost if life changes.",
      },
      {
        heading: "Online servicing and renewal experience",
        body: "First National's My Mortgage portal is mature and widely praised for easy lump-sum payments and payment increases. Compare RFA's online servicing capabilities and renewal rate competitiveness through your broker.",
      },
    ],
    extraFaqs: [
      {
        question: "What is the difference between RFA and First National?",
        answer:
          "Both are major Canadian broker-channel lenders focusing on residential mortgages rather than retail branches. RFA is a Schedule I Canadian bank, while First National is Canada's largest non-bank monoline lender.",
      },
      {
        question: "Do both RFA and First National require using a mortgage broker?",
        answer:
          "Yes — both lenders originate primarily through licensed Canadian mortgage brokers, so one broker can compare their live rates, closing conditions, and prepayment rules side by side.",
      },
      {
        question: "Which has fairer break penalties: RFA or First National?",
        answer:
          "Both avoid the worst Big 6 posted-rate IRD inflation on standard broker products, with First National especially well known for consistent discounted-rate IRD math. Always verify the exact penalty clause on your specific commitment.",
      },
      {
        question: "Are both RFA and First National registered as standard charges?",
        answer:
          "Yes, standard residential mortgages from both lenders typically use standard charges rather than collateral charges, making it easier and less expensive to switch lenders at renewal.",
      },
    ],
  },
  {
    slug: "tangerine-vs-simplii",
    leftSlug: "tangerine",
    rightSlug: "simplii",
    h1: "Tangerine vs Simplii Mortgage Rates",
    title: "Tangerine vs Simplii Mortgage Canada | Compare",
    seoDescription:
      "Compare Tangerine vs Simplii Financial mortgages in Canada: Scotiabank vs CIBC digital banks, Quebec coverage, HELOCs, and live 5-year rates.",
    keywords:
      "Tangerine vs Simplii mortgage, Simplii vs Tangerine mortgage rates, best online bank mortgage Canada, digital bank mortgages",
    intro:
      "Tangerine and Simplii Financial are Canada's two biggest no-fee digital banks — backed respectively by Scotiabank and CIBC. Both appeal to self-directed Canadians who want simple online or phone mortgage servicing without walking into a branch. Compare their live 5-year fixed and variable rates, provincial availability, and collateral-charge rules below.",
    framework: [
      {
        heading: "Parent-bank backing and provincial reach",
        body: "Tangerine is owned by Scotiabank and lends nationwide including Quebec. Simplii Financial is CIBC's digital banking arm and generally does not serve Quebec residents — an immediate filter if you live in Quebec.",
      },
      {
        heading: "Transparent pricing vs branch negotiation",
        body: "Both digital banks publish cleaner rates than Big 6 posted sheets, reducing haggling. Still, neither participates in the independent broker channel, so always benchmark their quotes against nesto, True North, and monolines.",
      },
      {
        heading: "Collateral charge and HELOC options",
        body: "Tangerine registers mortgages as collateral charges (which helps if you add a Tangerine HELOC later, but can add legal fees when switching out). Confirm Simplii's registration type and Secured Line of Credit terms before closing.",
      },
      {
        heading: "Prepayment and IRD penalty check",
        body: "Review closed fixed IRD penalty math and annual lump-sum prepayment limits on both quotes — parent-bank penalty structures can differ significantly from monoline lenders.",
      },
    ],
    extraFaqs: [
      {
        question: "Who owns Tangerine and Simplii Financial?",
        answer:
          "Tangerine is a wholly owned digital banking subsidiary of Scotiabank, while Simplii Financial is the direct digital banking division of CIBC. Both bring major-bank backing with lower overhead.",
      },
      {
        question: "Can Quebec residents get a mortgage from Tangerine or Simplii?",
        answer:
          "Tangerine serves borrowers nationwide including Quebec, whereas Simplii Financial generally excludes Quebec residents. Confirm exact provincial eligibility before starting an application.",
      },
      {
        question: "Do Tangerine or Simplii mortgages use collateral charges?",
        answer:
          "Tangerine registers mortgages as collateral charges, which can require legal fees if you transfer to a different lender at renewal. Confirm Simplii's registration structure on your mortgage commitment.",
      },
      {
        question: "Are Tangerine and Simplii cheaper than mortgage brokers?",
        answer:
          "Not always. While both beat Big 6 posted rates cleanly, online brokers like nesto, True North, and Butler Mortgage frequently post lower insured and insurable 5-year rates. Check the live hubs before locking.",
      },
    ],
  },
  {
    slug: "manulife-vs-td",
    leftSlug: "manulife",
    rightSlug: "td",
    h1: "Manulife vs TD Mortgage Rates",
    title: "Manulife vs TD Mortgage Rates Canada | Compare",
    seoDescription:
      "Compare Manulife One & Select vs TD FlexLine mortgages in Canada: daily-interest all-in-one cash flow vs traditional fixed, plus live rates.",
    keywords:
      "Manulife vs TD mortgage, Manulife One vs TD FlexLine, TD vs Manulife mortgage rates, all-in-one mortgage vs HELOC Canada",
    intro:
      "Manulife vs TD is the go-to comparison for financially disciplined Canadians weighing an all-in-one bank-account mortgage (Manulife One) against a traditional Big 5 readvanceable mortgage-plus-HELOC bundle (TD Home Equity FlexLine). Because Manulife One's Base Rate sits higher than closed 5-year fixed rates, the winner hinges on your monthly cash-flow surplus — test your exact numbers in our Manulife One calculator after checking today's live rates below.",
    framework: [
      {
        heading: "Manulife One daily-interest sweep vs TD FlexLine",
        body: "Manulife One merges your mortgage, chequing, savings, and HELOC into a single balance so every dollar of paycheque lowers daily interest immediately. TD FlexLine keeps your mortgage and revolving HELOC separate — simpler to track, with lower closed fixed rates on the main mortgage tranche.",
      },
      {
        heading: "When cash-flow surplus beats a lower fixed rate",
        body: "Manulife One only beats a cheaper TD closed fixed mortgage if you consistently leave positive monthly cash-flow surplus in the account (or pay down irregular bonuses/commissions). If you spend everything you earn each month, a lower closed fixed rate at TD costs less.",
      },
      {
        heading: "Zero break penalty on Manulife One open balance",
        body: "The variable main account in Manulife One is open, meaning you can pay down any amount or sell without an IRD penalty. TD's closed fixed terms carry Big 6 posted-rate IRD risk (Manulife fixed sub-accounts also carry closed penalties).",
      },
      {
        heading: "Monthly fee and spending discipline",
        body: "Manulife One charges a monthly account fee and makes re-borrowing equity as easy as tapping a debit card. Run both structures side by side in our Manulife One vs Traditional Mortgage calculator before deciding.",
      },
    ],
    extraFaqs: [
      {
        question: "Is Manulife One better than TD Home Equity FlexLine?",
        answer:
          "Manulife One shines for high-surplus, financially disciplined households or commissioned earners who want every idle dollar reducing daily mortgage interest with open payoff flexibility. TD FlexLine is usually cheaper for borrowers who spend close to their monthly net income and prefer locking a lower closed fixed rate.",
      },
      {
        question: "Why is Manulife One's Base Rate higher than TD's 5-year fixed rate?",
        answer:
          "Manulife One's main account is an open, readvanceable variable all-in-one facility — priced more like a HELOC than a closed fixed mortgage. You can lock sub-accounts inside Manulife One at fixed rates, or compare traditional Manulife Select mortgages against TD.",
      },
      {
        question: "Can I lock in a fixed rate inside Manulife One like TD FlexLine?",
        answer:
          "Yes. Both Manulife One and TD FlexLine allow you to lock portions of your balance into fixed-rate term sub-accounts while keeping a revolving variable component active.",
      },
      {
        question: "How can I calculate whether Manulife One will save me money vs TD?",
        answer:
          "Use our Manulife One vs Traditional Mortgage Calculator (/tools/manulife-one-calculator/) to plug in your mortgage balance, monthly net income, monthly expenses, Manulife One Base Rate, and TD's live fixed rate to see exact 5-year interest and payoff differences.",
      },
    ],
  },
];

export const EXTRA_LENDER_COMPARISONS: ComparisonPage[] = PAIR_SPECS.map(buildComparisonPage);
