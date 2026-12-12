import { calculateMonthlyPaymentSemiAnnual, semiAnnualMonthlyRate } from "./mortgageMath";

export interface ManulifeOneInput {
  mortgageBalance: number;
  amortizationYears: number;
  traditionalRate: number;
  manulifeBaseRate: number;
  monthlyNetIncome: number;
  monthlyNonMortgageExpenses: number;
  monthlyAccountFee: number;
  comparisonYears?: number;
}

export interface ManulifeOneComparisonResult {
  comparisonYears: number;
  traditionalMonthlyPayment: number;
  /** Gross monthly cash left after living expenses (available for mortgage + interest). */
  grossMonthlyMortgageCashFlow: number;
  /** Extra monthly surplus remaining after paying the traditional mortgage payment. */
  monthlyCashFlowSurplus: number;
  traditional: {
    interestOverTerm: number;
    endingBalance: number;
    payoffMonths: number;
  };
  /** Traditional mortgage if the borrower manually prepays their full extra cash-flow surplus. */
  traditionalWithPrepayment: {
    interestOverTerm: number;
    endingBalance: number;
    payoffMonths: number;
  };
  manulifeOne: {
    interestOverTerm: number;
    feesOverTerm: number;
    totalInterestAndFees: number;
    endingBalance: number;
    payoffMonths: number | null;
    negativeAmortization: boolean;
  };
  /** Positive means Manulife One saves interest+fees vs a standard traditional mortgage over the term. */
  netFiveYearSavingsVsTraditional: number;
  /** Positive means Manulife One beats even a traditional mortgage with manual extra prepayments. */
  netFiveYearSavingsVsPrepaidTraditional: number;
  /** Positive means Manulife One pays off sooner (in months) than a standard traditional mortgage. */
  monthsSavedVsTraditional: number | null;
}

const MAX_SIM_MONTHS = 600; // 50-year cap to avoid infinite loops on low/negative surplus

function simulateTraditional(
  principal: number,
  annualRatePercent: number,
  monthlyPayment: number,
  extraMonthlyPrepayment: number,
  comparisonMonths: number
): { interestOverTerm: number; endingBalance: number; payoffMonths: number } {
  const r = semiAnnualMonthlyRate(annualRatePercent);
  let balance = Math.max(0, principal);
  let interestOverTerm = 0;
  let endingBalance = balance;
  let payoffMonths = 0;

  for (let month = 1; month <= MAX_SIM_MONTHS; month++) {
    if (balance <= 0.01) break;
    const monthInterest = balance * r;
    const totalOutflow = monthlyPayment + Math.max(0, extraMonthlyPrepayment);
    const principalReduction = Math.min(balance, Math.max(0, totalOutflow - monthInterest));
    balance = Math.max(0, balance - principalReduction);
    payoffMonths = month;

    if (month <= comparisonMonths) {
      interestOverTerm += monthInterest;
      endingBalance = balance;
    }
    if (principalReduction <= 0 && month >= comparisonMonths) {
      payoffMonths = MAX_SIM_MONTHS;
      break;
    }
  }

  if (payoffMonths < comparisonMonths) {
    endingBalance = 0;
  }

  return { interestOverTerm, endingBalance, payoffMonths };
}

/**
 * Compares a Manulife One all-in-one mortgage account (daily-closing balance,
 * monthly compounding, monthly account fee) against a traditional Canadian
 * closed fixed mortgage (semi-annual compounding) — both standard and with
 * equivalent manual extra prepayments.
 */
export function calculateManulifeOneComparison(
  input: ManulifeOneInput
): ManulifeOneComparisonResult {
  const comparisonYears = Math.max(1, Math.round(input.comparisonYears ?? 5));
  const comparisonMonths = comparisonYears * 12;
  const principal = Math.max(0, input.mortgageBalance);
  const amortYears = Math.max(1, input.amortizationYears);
  const fee = Math.max(0, input.monthlyAccountFee);

  const traditionalMonthlyPayment = calculateMonthlyPaymentSemiAnnual(
    principal,
    input.traditionalRate,
    amortYears
  );

  const grossMonthlyMortgageCashFlow = input.monthlyNetIncome - input.monthlyNonMortgageExpenses;
  const monthlyCashFlowSurplus = grossMonthlyMortgageCashFlow - traditionalMonthlyPayment;

  const traditional = simulateTraditional(
    principal,
    input.traditionalRate,
    traditionalMonthlyPayment,
    0,
    comparisonMonths
  );

  const traditionalWithPrepayment = simulateTraditional(
    principal,
    input.traditionalRate,
    traditionalMonthlyPayment,
    Math.max(0, monthlyCashFlowSurplus),
    comparisonMonths
  );

  // Manulife One: variable monthly compounding on daily closing balance.
  // Income sits in the account before bills clear, trimming average daily balance
  // modestly during the month; net cash flow (income - expenses - interest - fee)
  // permanently reduces principal each month.
  const oneMonthlyRate = Math.max(0, input.manulifeBaseRate) / 100 / 12;
  const spentIncomeFloat = Math.min(
    Math.max(0, input.monthlyNetIncome),
    Math.max(0, input.monthlyNonMortgageExpenses)
  );
  const retainedSurplusFloat = Math.max(0, grossMonthlyMortgageCashFlow);
  // Conservative daily float credit: ~25% of cycled spending income + ~50% of retained surplus
  const monthlyFloatOffset = spentIncomeFloat * 0.25 + retainedSurplusFloat * 0.5;

  let oneBalance = principal;
  let oneInterestOverTerm = 0;
  let oneFeesOverTerm = 0;
  let oneEndingBalance = principal;
  let onePayoffMonths: number | null = null;
  let negativeAmortization = false;

  for (let month = 1; month <= MAX_SIM_MONTHS; month++) {
    if (oneBalance <= 0.01) {
      if (onePayoffMonths === null) onePayoffMonths = month - 1;
      break;
    }

    const avgDailyBalance = Math.max(0, oneBalance - monthlyFloatOffset);
    const monthInterest = avgDailyBalance * oneMonthlyRate;
    const netPrincipalReduction = grossMonthlyMortgageCashFlow - monthInterest - fee;

    if (netPrincipalReduction <= 0) {
      negativeAmortization = true;
    }

    oneBalance = Math.max(0, oneBalance - netPrincipalReduction);

    if (month <= comparisonMonths) {
      oneInterestOverTerm += monthInterest;
      oneFeesOverTerm += fee;
      oneEndingBalance = oneBalance;
    }

    if (oneBalance <= 0.01) {
      onePayoffMonths = month;
      if (month <= comparisonMonths) {
        oneEndingBalance = 0;
      }
      break;
    }
  }

  const totalInterestAndFees = oneInterestOverTerm + oneFeesOverTerm;
  const netFiveYearSavingsVsTraditional = traditional.interestOverTerm - totalInterestAndFees;
  const netFiveYearSavingsVsPrepaidTraditional =
    traditionalWithPrepayment.interestOverTerm - totalInterestAndFees;
  const monthsSavedVsTraditional =
    onePayoffMonths !== null ? traditional.payoffMonths - onePayoffMonths : null;

  return {
    comparisonYears,
    traditionalMonthlyPayment,
    grossMonthlyMortgageCashFlow,
    monthlyCashFlowSurplus,
    traditional,
    traditionalWithPrepayment,
    manulifeOne: {
      interestOverTerm: oneInterestOverTerm,
      feesOverTerm: oneFeesOverTerm,
      totalInterestAndFees,
      endingBalance: oneEndingBalance,
      payoffMonths: onePayoffMonths,
      negativeAmortization,
    },
    netFiveYearSavingsVsTraditional,
    netFiveYearSavingsVsPrepaidTraditional,
    monthsSavedVsTraditional,
  };
}
