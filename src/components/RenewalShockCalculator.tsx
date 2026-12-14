"use client";

import { useMemo, useState } from "react";
import { calculateRenewalShock } from "@/lib/renewalShockMath";

function formatCad(value: number): string {
  const abs = Math.abs(Math.round(value));
  const formatted = `$${abs.toLocaleString("en-CA")}`;
  return value < 0 ? `-${formatted}` : formatted;
}

function formatSignedCad(value: number): string {
  const rounded = Math.round(value);
  if (rounded > 0) return `+$${rounded.toLocaleString("en-CA")}`;
  if (rounded < 0) return `-$${Math.abs(rounded).toLocaleString("en-CA")}`;
  return "$0";
}

export default function RenewalShockCalculator({
  defaultPostedRate = 6.09,
  defaultNegotiatedRate = 4.49,
  defaultBestMarketRate = 4.19,
  reportedSampleN = 0,
}: {
  defaultPostedRate?: number;
  defaultNegotiatedRate?: number;
  defaultBestMarketRate?: number;
  reportedSampleN?: number;
}) {
  const [remainingBalance, setRemainingBalance] = useState(450_000);
  const [oldRate, setOldRate] = useState(2.19);
  const [remainingAmortizationYears, setRemainingAmortizationYears] = useState(20);
  const [renewalTermYears, setRenewalTermYears] = useState(5);
  const [postedRate, setPostedRate] = useState(defaultPostedRate);
  const [negotiatedMedianRate, setNegotiatedMedianRate] = useState(defaultNegotiatedRate);
  const [bestMarketRate, setBestMarketRate] = useState(defaultBestMarketRate);

  const result = useMemo(
    () =>
      calculateRenewalShock({
        remainingBalance,
        oldRate,
        remainingAmortizationYears,
        renewalTermYears,
        postedRate,
        negotiatedMedianRate,
        bestMarketRate,
      }),
    [
      remainingBalance,
      oldRate,
      remainingAmortizationYears,
      renewalTermYears,
      postedRate,
      negotiatedMedianRate,
      bestMarketRate,
    ]
  );

  const scenarios = [
    {
      data: result.posted,
      badge: "Worst Case (Auto-Renew)",
      badgeClass: "bg-rose-100 text-rose-800",
      cardClass: "border-rose-200 bg-rose-50/40",
      accentClass: "text-rose-700",
    },
    {
      data: result.negotiated,
      badge: reportedSampleN > 0 ? `Borrower Median (N=${reportedSampleN})` : "Negotiated Median",
      badgeClass: "bg-teal-100 text-teal-800",
      cardClass: "border-teal-300 bg-teal-50/50 ring-1 ring-teal-200",
      accentClass: "text-teal-700",
    },
    {
      data: result.bestMarket,
      badge: "Switch / Best Market",
      badgeClass: "bg-emerald-100 text-emerald-800",
      cardClass: "border-emerald-200 bg-emerald-50/40",
      accentClass: "text-emerald-700",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Inputs */}
        <div className="lg:col-span-5 p-6 md:p-8 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200 space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Your Expiring Mortgage</h2>
            <p className="text-sm text-slate-600 mt-1">
              Enter your expiring 2021–2023 rate and renewal balance to measure your monthly payment shock — and how much negotiating saves.
            </p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label htmlFor="shock-balance" className="text-sm font-semibold text-slate-700">
                Balance at Renewal
              </label>
              <span className="text-sm font-bold text-teal-700">{formatCad(remainingBalance)}</span>
            </div>
            <input
              id="shock-balance"
              type="number"
              min={50000}
              max={3000000}
              step={10000}
              value={remainingBalance}
              onChange={(e) => setRemainingBalance(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-teal-500"
            />
            <input
              type="range"
              aria-label="Balance at Renewal slider"
              min={100000}
              max={1500000}
              step={25000}
              value={Math.min(1500000, Math.max(100000, remainingBalance))}
              onChange={(e) => setRemainingBalance(Number(e.target.value))}
              className="w-full mt-2 accent-teal-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="shock-old-rate" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Expiring Rate (%)
              </label>
              <input
                id="shock-old-rate"
                type="number"
                min={0.5}
                max={10}
                step={0.05}
                value={oldRate}
                onChange={(e) => setOldRate(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-teal-500"
              />
              <p className="text-xs text-slate-500 mt-1">2021–2022 avg: ~1.8–2.5%</p>
            </div>
            <div>
              <label htmlFor="shock-amort" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Remaining Amortization
              </label>
              <select
                id="shock-amort"
                value={remainingAmortizationYears}
                onChange={(e) => setRemainingAmortizationYears(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-teal-500"
              >
                {[10, 15, 18, 20, 22, 25].map((yr) => (
                  <option key={yr} value={yr}>
                    {yr} years
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Live Renewal Rate Benchmarks (Editable)
            </p>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label htmlFor="shock-posted" className="block text-xs font-semibold text-slate-700 mb-1">
                  Posted (%)
                </label>
                <input
                  id="shock-posted"
                  type="number"
                  step={0.05}
                  value={postedRate}
                  onChange={(e) => setPostedRate(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium"
                />
              </div>
              <div>
                <label htmlFor="shock-median" className="block text-xs font-semibold text-slate-700 mb-1">
                  Negotiated (%)
                </label>
                <input
                  id="shock-median"
                  type="number"
                  step={0.05}
                  value={negotiatedMedianRate}
                  onChange={(e) => setNegotiatedMedianRate(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium"
                />
              </div>
              <div>
                <label htmlFor="shock-best" className="block text-xs font-semibold text-slate-700 mb-1">
                  Best Market (%)
                </label>
                <input
                  id="shock-best"
                  type="number"
                  step={0.05}
                  value={bestMarketRate}
                  onChange={(e) => setBestMarketRate(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium"
                />
              </div>
            </div>

            <div>
              <label htmlFor="shock-term" className="block text-xs font-semibold text-slate-700 mb-1">
                New Renewal Term
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[3, 5].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setRenewalTermYears(term)}
                    className={`py-2 rounded-lg text-sm font-semibold border transition ${
                      renewalTermYears === term
                        ? "bg-teal-600 text-white border-teal-600"
                        : "bg-white text-slate-700 border-slate-300 hover:border-teal-400"
                    }`}
                  >
                    {term}-Year Term
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400">Your Old Monthly Payment ({oldRate.toFixed(2)}%)</p>
              <p className="text-2xl font-bold mt-0.5">{formatCad(result.oldMonthlyPayment)}/mo</p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-teal-300 font-medium">
              {remainingAmortizationYears}-yr amort
            </span>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 p-6 md:p-8 space-y-6">
          {/* Loyalty Tax Callout */}
          <div className="rounded-xl bg-gradient-to-r from-slate-900 to-teal-900 text-white p-5 md:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Auto-Renewal &ldquo;Loyalty Tax&rdquo; You Can Avoid
            </p>
            <div className="flex flex-wrap items-baseline justify-between gap-4 mt-2">
              <div>
                <p className="text-3xl md:text-4xl font-bold text-white">
                  {formatCad(result.bestMarket.termSavingsVsPosted)}
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  saved in interest over {renewalTermYears} years by switching to {bestMarketRate.toFixed(2)}% instead of auto-renewing at {postedRate.toFixed(2)}%
                </p>
              </div>
              <div className="bg-white/10 rounded-lg px-4 py-2.5 text-right">
                <p className="text-xs text-teal-200">Negotiating to {negotiatedMedianRate.toFixed(2)}% saves</p>
                <p className="text-xl font-bold text-emerald-300">
                  {formatCad(result.negotiated.termSavingsVsPosted)}
                </p>
              </div>
            </div>
          </div>

          {/* 3-Scenario Shock Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {scenarios.map(({ data, badge, badgeClass, cardClass, accentClass }) => (
              <div key={data.label} className={`rounded-xl border p-4 flex flex-col justify-between ${cardClass}`}>
                <div>
                  <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full ${badgeClass}`}>
                    {badge}
                  </span>
                  <p className="text-xs text-slate-500 mt-2">Rate: {data.rate.toFixed(2)}%</p>
                  <p className="text-2xl font-bold text-slate-900 mt-0.5">
                    {formatCad(data.monthlyPayment)}
                    <span className="text-xs font-normal text-slate-500">/mo</span>
                  </p>
                  <p className={`text-sm font-bold mt-1 ${accentClass}`}>
                    {formatSignedCad(data.monthlyDelta)}/mo ({data.monthlyDeltaPercent >= 0 ? "+" : ""}
                    {data.monthlyDeltaPercent.toFixed(1)}%)
                  </p>
                </div>
                <div className="border-t border-slate-200/80 mt-4 pt-3 space-y-1 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Annual impact:</span>
                    <span className="font-semibold text-slate-900">{formatSignedCad(data.annualDelta)}/yr</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{renewalTermYears}-yr interest:</span>
                    <span className="font-semibold text-slate-900">{formatCad(data.interestOverTerm)}</span>
                  </div>
                  {data.termSavingsVsPosted > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold pt-1">
                      <span>Saves vs posted:</span>
                      <span>{formatCad(data.termSavingsVsPosted)}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* 30-Year Amortization Relief Option */}
          {remainingAmortizationYears < 30 && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm">
              <p className="font-bold text-amber-950">
                Cash-Flow Cushion: Re-Amortizing to 30 Years (Refinance)
              </p>
              <p className="text-amber-900 mt-1 leading-relaxed">
                At {negotiatedMedianRate.toFixed(2)}%, stretching your amortization from {remainingAmortizationYears} years back to 30 years drops your monthly payment to{" "}
                <strong>{formatCad(result.extended30Yr.monthlyPayment)}/mo</strong> — cutting{" "}
                <strong>{formatCad(result.extended30Yr.monthlyReliefVsStandardAmort)}/mo</strong> off your payment shock, at the cost of{" "}
                <strong>{formatCad(result.extended30Yr.extraInterestOverTermVsStandard)}</strong> in extra interest over {renewalTermYears} years (and triggering a refinance stress test).
              </p>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="/tools/renewal-offer-checker/"
              className="px-4 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition"
            >
              Grade Your Exact Renewal Letter →
            </a>
            <a
              href="/rates/renewal/"
              className="px-4 py-2.5 rounded-lg border border-slate-300 hover:border-teal-500 text-slate-800 font-semibold text-sm transition"
            >
              Compare Live Renewal Rates
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
