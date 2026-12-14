"use client";

import { useMemo, useState } from "react";
import {
  BANK_IRD_PROFILES,
  BANK_PENALTY_KEYS,
  calculateBankSpecificPenalty,
  lookupLiveBankRates,
  nearestStandardTermMonths,
  type BankPenaltyKey,
} from "@/lib/bankPenaltyMath";

function formatCurrency(value: number): string {
  return `$${Math.round(value).toLocaleString("en-CA")}`;
}

export default function MortgagePenaltyCalculator() {
  const [lenderKey, setLenderKey] = useState<BankPenaltyKey>("td");
  const [mortgageBalance, setMortgageBalance] = useState(400_000);
  const [contractRate, setContractRate] = useState(5.29);
  const [mortgageType, setMortgageType] = useState<"fixed" | "variable">("fixed");
  const [originalTerm, setOriginalTerm] = useState(60);
  const [monthsRemaining, setMonthsRemaining] = useState(30);

  // Origination posted rate & current comparison posted / discounted rates
  const [originalPostedRate, setOriginalPostedRate] = useState(6.79);
  const [comparisonPostedRate, setComparisonPostedRate] = useState(5.99);
  const [monolineComparisonRate, setMonolineComparisonRate] = useState(4.49);

  const liveRates = useMemo(
    () => lookupLiveBankRates(lenderKey, originalTerm, monthsRemaining),
    [lenderKey, originalTerm, monthsRemaining]
  );

  const handleLenderChange = (nextKey: BankPenaltyKey) => {
    setLenderKey(nextKey);
    const live = lookupLiveBankRates(nextKey, originalTerm, monthsRemaining);
    if (live.postedForRemainingTerm != null) {
      setComparisonPostedRate(Number(live.postedForRemainingTerm.toFixed(2)));
    }
    if (live.postedForOriginalTerm != null) {
      setOriginalPostedRate(Number(live.postedForOriginalTerm.toFixed(2)));
    }
    const monoLive = lookupLiveBankRates("monoline", originalTerm, monthsRemaining);
    if (monoLive.discountedForRemainingTerm != null) {
      setMonolineComparisonRate(Number(monoLive.discountedForRemainingTerm.toFixed(2)));
    }
  };

  const result = useMemo(
    () =>
      calculateBankSpecificPenalty({
        lenderKey,
        mortgageBalance,
        contractRate,
        mortgageType,
        monthsRemaining,
        originalPostedRate,
        comparisonPostedRate,
        monolineComparisonRate,
      }),
    [
      lenderKey,
      mortgageBalance,
      contractRate,
      mortgageType,
      monthsRemaining,
      originalPostedRate,
      comparisonPostedRate,
      monolineComparisonRate,
    ]
  );

  const nearestTermYears = nearestStandardTermMonths(monthsRemaining) / 12;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-200 space-y-8">
      {/* Bank Selector Pills */}
      <div>
        <p className="text-sm font-semibold text-slate-700 mb-2">
          1. Select Your Lender (Big 5 Posted-Rate IRD vs. Fair-Penalty Monoline)
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {BANK_PENALTY_KEYS.map((key) => {
            const prof = BANK_IRD_PROFILES[key];
            const active = lenderKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleLenderChange(key)}
                className={`px-3 py-2.5 rounded-lg border text-sm font-semibold transition text-center ${
                  active
                    ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400 hover:bg-white"
                }`}
              >
                {prof.shortName}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-slate-500 mt-2">
          <strong>{result.lender.name}:</strong> {result.lender.roundingRule}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Mortgage Details */}
        <div className="space-y-5">
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-4">
            <h2 className="font-semibold text-slate-900 flex items-center gap-2 text-base">
              <span className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 text-xs">
                2
              </span>
              Your Current Mortgage
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pen-balance" className="block text-sm font-medium text-slate-700 mb-1">
                  Remaining Balance
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                  <input
                    id="pen-balance"
                    type="number"
                    min={10000}
                    step={10000}
                    value={mortgageBalance}
                    onChange={(e) => setMortgageBalance(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pen-rate" className="block text-sm font-medium text-slate-700 mb-1">
                  Your Contract Rate
                </label>
                <div className="relative">
                  <input
                    id="pen-rate"
                    type="number"
                    min={0.5}
                    max={15}
                    step={0.05}
                    value={contractRate}
                    onChange={(e) => setContractRate(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-teal-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">%</span>
                </div>
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-700 mb-1">Mortgage Type</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMortgageType("fixed")}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${
                    mortgageType === "fixed"
                      ? "bg-teal-600 text-white border-teal-600"
                      : "bg-white text-slate-700 border-slate-300 hover:border-teal-300"
                  }`}
                >
                  Closed Fixed Rate
                </button>
                <button
                  type="button"
                  onClick={() => setMortgageType("variable")}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${
                    mortgageType === "variable"
                      ? "bg-teal-600 text-white border-teal-600"
                      : "bg-white text-slate-700 border-slate-300 hover:border-teal-300"
                  }`}
                >
                  Closed Variable Rate
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pen-months" className="block text-sm font-medium text-slate-700 mb-1">
                  Months Remaining
                </label>
                <select
                  id="pen-months"
                  value={monthsRemaining}
                  onChange={(e) => {
                    const nextMonths = Number(e.target.value);
                    setMonthsRemaining(nextMonths);
                    const live = lookupLiveBankRates(lenderKey, originalTerm, nextMonths);
                    if (live.postedForRemainingTerm != null) {
                      setComparisonPostedRate(Number(live.postedForRemainingTerm.toFixed(2)));
                    }
                  }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-teal-500"
                >
                  {[6, 12, 18, 24, 30, 36, 42, 48, 54].map((m) => (
                    <option key={m} value={m}>
                      {m} months ({(m / 12).toFixed(m % 12 === 0 ? 0 : 1)} yr{m === 12 ? "" : "s"})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="pen-orig-term" className="block text-sm font-medium text-slate-700 mb-1">
                  Original Term
                </label>
                <select
                  id="pen-orig-term"
                  value={originalTerm}
                  onChange={(e) => setOriginalTerm(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-teal-500"
                >
                  <option value={24}>2 years</option>
                  <option value={36}>3 years</option>
                  <option value={48}>4 years</option>
                  <option value={60}>5 years</option>
                  <option value={84}>7 years</option>
                  <option value={120}>10 years</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - IRD Inputs */}
        <div className="space-y-5">
          {mortgageType === "fixed" ? (
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-4">
              <h2 className="font-semibold text-slate-900 flex items-center gap-2 text-base">
                <span className="w-6 h-6 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 text-xs">
                  3
                </span>
                IRD Comparison Rates ({nearestTermYears}-Year Remaining Match)
              </h2>

              {result.lender.isBigBank && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pen-orig-posted" className="block text-sm font-medium text-slate-700 mb-1">
                      Posted Rate When You Signed
                    </label>
                    <div className="relative">
                      <input
                        id="pen-orig-posted"
                        type="number"
                        step={0.05}
                        value={originalPostedRate}
                        onChange={(e) => setOriginalPostedRate(Math.max(0, Number(e.target.value) || 0))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-teal-500"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">%</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Implied original discount: <strong>{result.originalDiscount.toFixed(2)}%</strong> off posted
                    </p>
                  </div>

                  <div>
                    <label htmlFor="pen-comp-posted" className="block text-sm font-medium text-slate-700 mb-1">
                      Today&apos;s {nearestTermYears}-Yr Posted ({result.lender.shortName})
                    </label>
                    <div className="relative">
                      <input
                        id="pen-comp-posted"
                        type="number"
                        step={0.05}
                        value={comparisonPostedRate}
                        onChange={(e) => setComparisonPostedRate(Math.max(0, Number(e.target.value) || 0))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-teal-500"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">%</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {liveRates.postedForRemainingTerm != null
                        ? `Live ${result.lender.shortName} ${nearestTermYears}-yr posted: ${liveRates.postedForRemainingTerm.toFixed(2)}%`
                        : "Check your bank's current posted sheet for this term"}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="pen-mono-rate" className="block text-sm font-medium text-slate-700 mb-1">
                  Today&apos;s {nearestTermYears}-Yr Discounted Rate (Monoline Benchmark)
                </label>
                <div className="relative">
                  <input
                    id="pen-mono-rate"
                    type="number"
                    step={0.05}
                    value={monolineComparisonRate}
                    onChange={(e) => setMonolineComparisonRate(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-teal-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">%</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Used to show how much a fair-penalty monoline (like First National or RFA) would charge for the exact same break.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-teal-50 rounded-xl p-5 border border-teal-200 space-y-2">
              <h2 className="font-semibold text-teal-900">Variable Mortgages Skip IRD</h2>
              <p className="text-sm text-teal-800 leading-relaxed">
                Standard closed variable mortgages across Canada — at both Big 5 banks and monolines — charge <strong>3 months&apos; interest</strong> on your remaining balance instead of an Interest Rate Differential.
              </p>
            </div>
          )}

          <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 text-xs text-amber-900 space-y-1">
            <p className="font-semibold">Contract Note ({result.lender.shortName}):</p>
            <p>{result.lender.formulaNote}</p>
            <p className="text-amber-800">{result.lender.typicalDischargeNote}</p>
          </div>
        </div>
      </div>

      {/* Results Banner + Big-5 vs Monoline Trap Comparison */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <p className="text-xs uppercase tracking-wider text-teal-300 font-semibold">
              Estimated {result.lender.shortName} Break Penalty
            </p>
            <p className="text-5xl font-bold text-rose-400 mt-1">
              {formatCurrency(result.bankFinalPenalty)}
            </p>
            <p className="text-sm text-slate-300 mt-2">
              Binding formula: <strong>{result.bindingMethod}</strong>
            </p>
          </div>

          <div className="bg-white/10 rounded-xl p-5 border border-white/10 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-300">3 Months&apos; Interest</span>
              <span className="font-bold">{formatCurrency(result.threeMonthInterest)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-300">
                {result.lender.isBigBank ? `${result.lender.shortName} Posted-Rate IRD` : "Monoline Discounted IRD"}
              </span>
              <span className="font-bold">{formatCurrency(result.bankIrd)}</span>
            </div>
            {result.lender.isBigBank && mortgageType === "fixed" && (
              <>
                <div className="border-t border-white/15 pt-2 mt-2 flex justify-between text-sm">
                  <span className="text-teal-300">Same Break at Fair-Penalty Monoline</span>
                  <span className="font-bold text-teal-300">
                    {formatCurrency(result.monolineFinalPenalty)}
                  </span>
                </div>
                {result.postedIrdTrapPremium > 0 && (
                  <div className="flex justify-between text-sm bg-rose-500/20 rounded-lg px-3 py-2 mt-2">
                    <span className="text-rose-200 font-medium">Big-Bank Posted-IRD Trap Extra Cost</span>
                    <span className="font-bold text-rose-200">
                      +{formatCurrency(result.postedIrdTrapPremium)}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-4">
          {result.explanation} Want to see our daily audited Big 5 break-cost table? View{" "}
          <a href="/mortgage-break-costs/" className="text-teal-300 underline hover:text-white">
            live Big 5 mortgage break costs
          </a>{" "}
          or compare{" "}
          <a href="/compare/firstnational-vs-td/" className="text-teal-300 underline hover:text-white">
            First National vs. TD
          </a>
          .
        </p>
      </div>
    </div>
  );
}
