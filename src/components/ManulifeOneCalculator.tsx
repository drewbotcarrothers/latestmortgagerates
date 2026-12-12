import { useMemo, useState } from "react";
import { calculateManulifeOneComparison } from "@/lib/manulifeOneMath";

function formatCad(value: number): string {
  const abs = Math.abs(Math.round(value));
  const formatted = `$${abs.toLocaleString("en-CA")}`;
  return value < 0 ? `-${formatted}` : formatted;
}

function formatMonthsToYears(months: number | null): string {
  if (months === null) return "Does not pay off";
  const yrs = Math.floor(months / 12);
  const rem = months % 12;
  if (rem === 0) return `${yrs} yr${yrs === 1 ? "" : "s"}`;
  return `${yrs} yr ${rem} mo`;
}

export default function ManulifeOneCalculator({
  defaultTraditionalRate = 4.49,
  defaultBaseRate = 5.2,
}: {
  defaultTraditionalRate?: number;
  defaultBaseRate?: number;
}) {
  const [mortgageBalance, setMortgageBalance] = useState(400_000);
  const [amortizationYears, setAmortizationYears] = useState(25);
  const [traditionalRate, setTraditionalRate] = useState(defaultTraditionalRate);
  const [manulifeBaseRate, setManulifeBaseRate] = useState(defaultBaseRate);
  const [monthlyNetIncome, setMonthlyNetIncome] = useState(8_500);
  const [monthlyNonMortgageExpenses, setMonthlyNonMortgageExpenses] = useState(5_200);
  const [monthlyAccountFee, setMonthlyAccountFee] = useState(16.95);

  const result = useMemo(
    () =>
      calculateManulifeOneComparison({
        mortgageBalance,
        amortizationYears,
        traditionalRate,
        manulifeBaseRate,
        monthlyNetIncome,
        monthlyNonMortgageExpenses,
        monthlyAccountFee,
        comparisonYears: 5,
      }),
    [
      mortgageBalance,
      amortizationYears,
      traditionalRate,
      manulifeBaseRate,
      monthlyNetIncome,
      monthlyNonMortgageExpenses,
      monthlyAccountFee,
    ]
  );

  const oneWinsStandard = result.netFiveYearSavingsVsTraditional > 0;
  const oneWinsPrepaid = result.netFiveYearSavingsVsPrepaidTraditional > 0;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Inputs */}
        <div className="lg:col-span-5 p-6 md:p-8 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200 space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Your Mortgage &amp; Monthly Cash Flow</h2>
            <p className="text-sm text-slate-600 mt-1">
              Enter your current mortgage balance, competing fixed rate, and realistic monthly income minus non-mortgage spending.
            </p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label htmlFor="m1-balance" className="text-sm font-semibold text-slate-700">
                Mortgage Balance
              </label>
              <span className="text-sm font-bold text-teal-700">{formatCad(mortgageBalance)}</span>
            </div>
            <input
              id="m1-balance"
              type="number"
              min={50000}
              max={3000000}
              step={10000}
              value={mortgageBalance}
              onChange={(e) => setMortgageBalance(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
            <input
              type="range"
              aria-label="Mortgage Balance slider"
              min={100000}
              max={1500000}
              step={25000}
              value={Math.min(1500000, Math.max(100000, mortgageBalance))}
              onChange={(e) => setMortgageBalance(Number(e.target.value))}
              className="w-full mt-2 accent-teal-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="m1-base-rate" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Manulife One Rate (%)
              </label>
              <input
                id="m1-base-rate"
                type="number"
                min={1}
                max={12}
                step={0.05}
                value={manulifeBaseRate}
                onChange={(e) => setManulifeBaseRate(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-teal-500"
              />
              <p className="text-xs text-slate-500 mt-1">Default: Base Rate (Prime + 0.50%)</p>
            </div>
            <div>
              <label htmlFor="m1-trad-rate" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Traditional 5-Yr Fixed (%)
              </label>
              <input
                id="m1-trad-rate"
                type="number"
                min={1}
                max={12}
                step={0.05}
                value={traditionalRate}
                onChange={(e) => setTraditionalRate(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-teal-500"
              />
              <p className="text-xs text-slate-500 mt-1">Canadian semi-annual</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="m1-income" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Monthly Net Income ($)
              </label>
              <input
                id="m1-income"
                type="number"
                min={0}
                max={100000}
                step={250}
                value={monthlyNetIncome}
                onChange={(e) => setMonthlyNetIncome(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-teal-500"
              />
              <p className="text-xs text-slate-500 mt-1">After-tax deposited</p>
            </div>
            <div>
              <label htmlFor="m1-expenses" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Monthly Expenses ($)
              </label>
              <input
                id="m1-expenses"
                type="number"
                min={0}
                max={100000}
                step={250}
                value={monthlyNonMortgageExpenses}
                onChange={(e) => setMonthlyNonMortgageExpenses(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-teal-500"
              />
              <p className="text-xs text-slate-500 mt-1">Excluding mortgage</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="m1-amort" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Amortization (Years)
              </label>
              <select
                id="m1-amort"
                value={amortizationYears}
                onChange={(e) => setAmortizationYears(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-teal-500"
              >
                {[10, 15, 20, 25, 30].map((yr) => (
                  <option key={yr} value={yr}>
                    {yr} years
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="m1-fee" className="block text-sm font-semibold text-slate-700 mb-1.5">
                One Monthly Fee ($)
              </label>
              <input
                id="m1-fee"
                type="number"
                min={0}
                max={50}
                step={0.05}
                value={monthlyAccountFee}
                onChange={(e) => setMonthlyAccountFee(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-teal-500"
              />
              <p className="text-xs text-slate-500 mt-1">Standard: $16.95/mo</p>
            </div>
          </div>

          {/* Live Surplus Pill */}
          <div
            className={`rounded-xl p-4 border ${
              result.monthlyCashFlowSurplus >= 500
                ? "bg-emerald-50 border-emerald-200"
                : result.monthlyCashFlowSurplus >= 0
                  ? "bg-amber-50 border-amber-200"
                  : "bg-rose-50 border-rose-200"
            }`}
          >
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-700">Traditional Monthly Payment</span>
              <span className="font-bold text-slate-900">{formatCad(result.traditionalMonthlyPayment)}</span>
            </div>
            <div className="flex justify-between items-center text-sm mt-1">
              <span className="font-medium text-slate-700">Extra Monthly Cash-Flow Surplus</span>
              <span
                className={`font-bold ${
                  result.monthlyCashFlowSurplus >= 0 ? "text-emerald-700" : "text-rose-700"
                }`}
              >
                {result.monthlyCashFlowSurplus >= 0 ? "+" : ""}
                {formatCad(result.monthlyCashFlowSurplus)}/mo
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-2">
              {result.monthlyCashFlowSurplus >= 500
                ? "Strong positive surplus — every unspent dollar sits against your balance daily."
                : result.monthlyCashFlowSurplus >= 0
                  ? "Modest surplus — check whether the higher Manulife One rate outweighs your daily float."
                  : "Negative surplus — your income after expenses does not cover the traditional payment; Manulife One will grow debt if spending is not cut."}
            </p>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 p-6 md:p-8 space-y-6">
          {/* Headline Verdict */}
          <div
            className={`rounded-xl p-5 border ${
              result.manulifeOne.negativeAmortization
                ? "bg-rose-50 border-rose-200"
                : oneWinsStandard
                  ? "bg-teal-50 border-teal-200"
                  : "bg-amber-50 border-amber-200"
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              5-Year Cost Verdict
            </p>
            {result.manulifeOne.negativeAmortization ? (
              <>
                <h3 className="text-2xl font-bold text-rose-900">
                  Warning: Cash flow does not cover monthly interest
                </h3>
                <p className="text-sm text-rose-800 mt-1">
                  With {formatCad(result.grossMonthlyMortgageCashFlow)}/mo left after living expenses, your Manulife One balance would grow instead of shrinking. Reduce expenses or increase income to test a viable payoff plan.
                </p>
              </>
            ) : oneWinsStandard ? (
              <>
                <h3 className="text-2xl font-bold text-teal-900">
                  Manulife One saves {formatCad(result.netFiveYearSavingsVsTraditional)} over 5 years vs. a standard fixed mortgage
                </h3>
                <p className="text-sm text-teal-800 mt-1">
                  {oneWinsPrepaid
                    ? `It also edges out manually prepaying a traditional mortgage by ${formatCad(result.netFiveYearSavingsVsPrepaidTraditional)} thanks to daily paycheque float.`
                    : `However, if you had the discipline to manually prepay that same ${formatCad(Math.max(0, result.monthlyCashFlowSurplus))}/mo onto a ${traditionalRate.toFixed(2)}% traditional mortgage, the traditional fixed rate would save ${formatCad(Math.abs(result.netFiveYearSavingsVsPrepaidTraditional))} more over 5 years.`}
                </p>
              </>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-amber-900">
                  Traditional {traditionalRate.toFixed(2)}% fixed saves {formatCad(Math.abs(result.netFiveYearSavingsVsTraditional))} over 5 years
                </h3>
                <p className="text-sm text-amber-800 mt-1">
                  At {manulifeBaseRate.toFixed(2)}% plus ${monthlyAccountFee.toFixed(2)}/mo in fees, your current surplus ({formatCad(Math.max(0, result.monthlyCashFlowSurplus))}/mo) is not large enough to offset the lower closed fixed rate.
                </p>
              </>
            )}
          </div>

          {/* 3-Column Comparison Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">5-Year Metric</th>
                  <th className="text-right px-4 py-3 font-semibold text-teal-700">Manulife One</th>
                  <th className="text-right px-4 py-3 font-semibold">Traditional Fixed</th>
                  <th className="text-right px-4 py-3 font-semibold">Fixed + Prepay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-3 font-medium text-slate-700">Interest Rate</td>
                  <td className="px-4 py-3 text-right font-semibold text-teal-700">{manulifeBaseRate.toFixed(2)}%</td>
                  <td className="px-4 py-3 text-right">{traditionalRate.toFixed(2)}%</td>
                  <td className="px-4 py-3 text-right">{traditionalRate.toFixed(2)}%</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-slate-700">5-Year Interest Paid</td>
                  <td className="px-4 py-3 text-right font-semibold">{formatCad(result.manulifeOne.interestOverTerm)}</td>
                  <td className="px-4 py-3 text-right">{formatCad(result.traditional.interestOverTerm)}</td>
                  <td className="px-4 py-3 text-right">{formatCad(result.traditionalWithPrepayment.interestOverTerm)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-slate-700">5-Year Account Fees</td>
                  <td className="px-4 py-3 text-right">{formatCad(result.manulifeOne.feesOverTerm)}</td>
                  <td className="px-4 py-3 text-right">$0</td>
                  <td className="px-4 py-3 text-right">$0</td>
                </tr>
                <tr className="bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold text-slate-900">Total 5-Year Interest + Fees</td>
                  <td className="px-4 py-3 text-right font-bold text-teal-700">
                    {formatCad(result.manulifeOne.totalInterestAndFees)}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900">
                    {formatCad(result.traditional.interestOverTerm)}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-700">
                    {formatCad(result.traditionalWithPrepayment.interestOverTerm)}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-slate-700">Balance After 5 Years</td>
                  <td className="px-4 py-3 text-right font-semibold">{formatCad(result.manulifeOne.endingBalance)}</td>
                  <td className="px-4 py-3 text-right">{formatCad(result.traditional.endingBalance)}</td>
                  <td className="px-4 py-3 text-right">{formatCad(result.traditionalWithPrepayment.endingBalance)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-slate-700">Estimated Full Payoff</td>
                  <td className="px-4 py-3 text-right font-semibold text-teal-700">
                    {formatMonthsToYears(result.manulifeOne.payoffMonths)}
                  </td>
                  <td className="px-4 py-3 text-right">{formatMonthsToYears(result.traditional.payoffMonths)}</td>
                  <td className="px-4 py-3 text-right font-semibold text-emerald-700">
                    {formatMonthsToYears(result.traditionalWithPrepayment.payoffMonths)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            <strong>Model assumptions:</strong> Traditional fixed columns use Canadian semi-annual compounding. Manulife One models monthly compounding on an open variable main account with daily float credit for deposited net income and the monthly account fee. Fixed sub-accounts locked inside Manulife One can lower your blended rate below the variable Base Rate.
          </p>
        </div>
      </div>
    </div>
  );
}
