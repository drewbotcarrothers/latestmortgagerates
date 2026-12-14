import { calculateIrd, threeMonthInterestOnBalance } from "./mortgageMath";
import { publishedRates, type PublishedRate } from "./publishedRates";

export type BankPenaltyKey = "rbc" | "td" | "bmo" | "scotiabank" | "cibc" | "monoline";

export interface BankIrdProfile {
  key: BankPenaltyKey;
  name: string;
  shortName: string;
  isBigBank: boolean;
  lenderHref: string;
  roundingRule: string;
  formulaNote: string;
  typicalDischargeNote: string;
}

export const BANK_IRD_PROFILES: Record<BankPenaltyKey, BankIrdProfile> = {
  rbc: {
    key: "rbc",
    name: "RBC Royal Bank",
    shortName: "RBC",
    isBigBank: true,
    lenderHref: "/lenders/rbc/",
    roundingRule: "Uses posted rate for the nearest remaining term (typically rounded to closest standard term).",
    formulaNote:
      "Subtracts your original posted-rate discount from today's posted rate for the remaining term, widening the spread.",
    typicalDischargeNote: "Plus provincial mortgage discharge/assignment fee ($250–$400 typical outside QC).",
  },
  td: {
    key: "td",
    name: "TD Canada Trust",
    shortName: "TD",
    isBigBank: true,
    lenderHref: "/lenders/td/",
    roundingRule: "Uses today's posted rate for the closest remaining term minus your original discount off posted.",
    formulaNote:
      "Because TD registers most mortgages as collateral charges, switching lenders mid-term can also incur legal fees.",
    typicalDischargeNote: "Plus provincial discharge fee and possible collateral transfer legal costs.",
  },
  bmo: {
    key: "bmo",
    name: "BMO Bank of Montreal",
    shortName: "BMO",
    isBigBank: true,
    lenderHref: "/lenders/bmo/",
    roundingRule: "Compares against BMO's current posted rate for the nearest remaining term minus original posted discount.",
    formulaNote:
      "Check whether your mortgage is a full-feature closed fixed or a restricted Smart Fixed product before breaking.",
    typicalDischargeNote: "Plus provincial discharge/reinvestment administration fee.",
  },
  scotiabank: {
    key: "scotiabank",
    name: "Scotiabank",
    shortName: "Scotiabank",
    isBigBank: true,
    lenderHref: "/lenders/scotiabank/",
    roundingRule: "Uses Scotiabank's posted rate for the term closest to time remaining minus your origination discount.",
    formulaNote:
      "Scotiabank fixed penalties use posted-rate discount IRD; STEP collateral switches may also carry legal transfer costs.",
    typicalDischargeNote: "Plus provincial discharge/administration fee.",
  },
  cibc: {
    key: "cibc",
    name: "CIBC",
    shortName: "CIBC",
    isBigBank: true,
    lenderHref: "/lenders/cibc/",
    roundingRule: "Compares against CIBC's current posted rate for the nearest remaining term minus original posted discount.",
    formulaNote:
      "If you received cash-back at origination, CIBC also claws back a pro-rated portion of the cash-back on top of IRD.",
    typicalDischargeNote: "Plus provincial discharge fee (and pro-rated cash-back clawback if applicable).",
  },
  monoline: {
    key: "monoline",
    name: "Fair-Penalty Monoline (e.g. First National / RFA)",
    shortName: "Monoline",
    isBigBank: false,
    lenderHref: "/lenders/firstnational/",
    roundingRule: "Compares your contract rate directly against today's discounted rate for the remaining term.",
    formulaNote:
      "Avoids inflated Big-5 posted-rate discount inflation, frequently saving thousands on mid-term fixed breaks.",
    typicalDischargeNote: "Standard mortgage charge; plus modest provincial discharge fee.",
  },
};

export const BANK_PENALTY_KEYS: BankPenaltyKey[] = [
  "rbc",
  "td",
  "bmo",
  "scotiabank",
  "cibc",
  "monoline",
];

/** Nearest standard Canadian mortgage term in months (12, 24, 36, 48, 60). */
export function nearestStandardTermMonths(monthsRemaining: number): number {
  const terms = [12, 24, 36, 48, 60];
  let best = terms[0];
  let bestDiff = Math.abs(monthsRemaining - best);
  for (const t of terms) {
    const diff = Math.abs(monthsRemaining - t);
    if (diff < bestDiff) {
      best = t;
      bestDiff = diff;
    }
  }
  return best;
}

export interface LiveBankRates {
  postedForOriginalTerm: number | null;
  postedForRemainingTerm: number | null;
  discountedForRemainingTerm: number | null;
}

/** Pulls real posted and discounted rates from data/rates.json without inventing numbers. */
export function lookupLiveBankRates(
  lenderKey: BankPenaltyKey,
  originalTermMonths: number,
  monthsRemaining: number,
  rows: readonly PublishedRate[] = publishedRates
): LiveBankRates {
  const remainingTerm = nearestStandardTermMonths(monthsRemaining);

  const findPosted = (slug: string, term: number): number | null => {
    const matches = rows.filter(
      (r) => r.lender_slug === slug && r.rate_type === "fixed" && r.term_months === term
    );
    const withPosted = matches.find((r) => typeof r.posted_rate === "number" && r.posted_rate > 0);
    if (withPosted && typeof withPosted.posted_rate === "number") return withPosted.posted_rate;
    const shelf = matches.find((r) => {
      const raw = r.raw_data as { section?: string; product?: string } | null | undefined;
      return raw?.section === "posted" || /posted/i.test(raw?.product || "");
    });
    return shelf && typeof shelf.rate === "number" ? shelf.rate : null;
  };

  const findDiscounted = (slugs: string[], term: number): number | null => {
    const matches = rows
      .filter(
        (r) =>
          slugs.includes(r.lender_slug) &&
          r.rate_type === "fixed" &&
          r.term_months === term &&
          r.mortgage_type === "uninsured" &&
          typeof r.rate === "number" &&
          r.rate > 0
      )
      .sort((a, b) => a.rate - b.rate);
    return matches[0]?.rate ?? null;
  };

  if (lenderKey === "monoline") {
    const discounted =
      findDiscounted(["firstnational", "rfa", "cmls"], remainingTerm) ??
      findDiscounted(["firstnational", "rfa", "cmls"], 60);
    return {
      postedForOriginalTerm: null,
      postedForRemainingTerm: null,
      discountedForRemainingTerm: discounted,
    };
  }

  return {
    postedForOriginalTerm: findPosted(lenderKey, originalTermMonths),
    postedForRemainingTerm: findPosted(lenderKey, remainingTerm),
    discountedForRemainingTerm: findDiscounted([lenderKey], remainingTerm),
  };
}

export interface BankPenaltyInput {
  lenderKey: BankPenaltyKey;
  mortgageBalance: number;
  contractRate: number;
  mortgageType: "fixed" | "variable";
  monthsRemaining: number;
  /** Original posted rate when the mortgage was funded (used to calculate original discount off posted). */
  originalPostedRate: number;
  /** Today's posted rate for the remaining term at a Big 5 bank. */
  comparisonPostedRate: number;
  /** Today's discounted comparison rate for the remaining term (monoline benchmark). */
  monolineComparisonRate: number;
}

export interface BankPenaltyResult {
  lender: BankIrdProfile;
  threeMonthInterest: number;
  originalDiscount: number;
  bankComparisonRate: number;
  bankIrd: number;
  bankFinalPenalty: number;
  bindingMethod: "3 Months Interest" | "Posted-Rate IRD" | "Discounted IRD";
  monolineIrd: number;
  monolineFinalPenalty: number;
  /** Extra dollars charged by a Big 5 posted-rate formula vs. a fair-penalty monoline. */
  postedIrdTrapPremium: number;
  explanation: string;
}

export function calculateBankSpecificPenalty(input: BankPenaltyInput): BankPenaltyResult {
  const lender = BANK_IRD_PROFILES[input.lenderKey];
  const threeMonthInterest = threeMonthInterestOnBalance(input.mortgageBalance, input.contractRate);

  const originalDiscount = Math.max(0, Number((input.originalPostedRate - input.contractRate).toFixed(2)));
  const bankComparisonRate = Math.max(
    0,
    Number((input.comparisonPostedRate - originalDiscount).toFixed(2))
  );

  const bankIrdRaw =
    input.mortgageType === "variable"
      ? 0
      : lender.isBigBank
        ? calculateIrd(input.mortgageBalance, input.contractRate, bankComparisonRate, input.monthsRemaining)
        : calculateIrd(
            input.mortgageBalance,
            input.contractRate,
            input.monolineComparisonRate,
            input.monthsRemaining
          );

  const monolineIrd =
    input.mortgageType === "variable"
      ? 0
      : calculateIrd(
          input.mortgageBalance,
          input.contractRate,
          input.monolineComparisonRate,
          input.monthsRemaining
        );

  const bankFinalPenalty =
    input.mortgageType === "variable"
      ? threeMonthInterest
      : Math.max(threeMonthInterest, bankIrdRaw);

  const monolineFinalPenalty =
    input.mortgageType === "variable"
      ? threeMonthInterest
      : Math.max(threeMonthInterest, monolineIrd);

  const postedIrdTrapPremium = Math.max(0, bankFinalPenalty - monolineFinalPenalty);

  let bindingMethod: BankPenaltyResult["bindingMethod"] = "3 Months Interest";
  if (input.mortgageType === "fixed" && bankIrdRaw > threeMonthInterest) {
    bindingMethod = lender.isBigBank ? "Posted-Rate IRD" : "Discounted IRD";
  }

  let explanation: string;
  if (input.mortgageType === "variable") {
    explanation = `${lender.shortName} closed variable mortgages typically charge 3 months' interest on your remaining balance (${input.contractRate.toFixed(2)}% ÷ 12 × 3 × balance).`;
  } else if (bindingMethod === "Posted-Rate IRD") {
    explanation = `${lender.shortName} subtracts your ${originalDiscount.toFixed(2)}% origination discount off posted from today's ${input.comparisonPostedRate.toFixed(2)}% posted rate for the remaining term, creating a ${bankComparisonRate.toFixed(2)}% comparison rate — which widens the IRD above 3 months' interest.`;
  } else if (bindingMethod === "Discounted IRD") {
    explanation = `A fair-penalty monoline compares your ${input.contractRate.toFixed(2)}% contract rate directly to today's ${input.monolineComparisonRate.toFixed(2)}% discounted rate for the remaining term.`;
  } else {
    explanation = `Three months' interest exceeds the Interest Rate Differential right now, so ${lender.shortName} charges 3 months' interest on your balance.`;
  }

  return {
    lender,
    threeMonthInterest,
    originalDiscount,
    bankComparisonRate,
    bankIrd: bankIrdRaw,
    bankFinalPenalty,
    bindingMethod,
    monolineIrd,
    monolineFinalPenalty,
    postedIrdTrapPremium,
    explanation,
  };
}
