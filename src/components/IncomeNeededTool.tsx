"use client";

import { useMemo, useState } from "react";
import {
  buildCityIncomeTable,
  calculateIncomeNeeded,
  type DownPaymentMode,
} from "@/lib/incomeNeeded";

function cad(value: number): string {
  return `$${Math.round(value).toLocaleString("en-CA")}`;
}

export default function IncomeNeededTool({
  liveInsuredRate,
  liveUninsuredRate,
  asOfLabel,
}: {
  liveInsuredRate: number;
  liveUninsuredRate: number;
  asOfLabel: string;
}) {
  const [downPaymentMode, setDownPaymentMode] = useState<DownPaymentMode>("twenty_percent");
  const [amortizationYears, setAmortizationYears] = useState(25);
  const [rateOffset, setRateOffset] = useState<number>(0);
  const [customPrice, setCustomPrice] = useState(750_000);
  const [copied, setCopied] = useState(false);

  const baseLiveRate = downPaymentMode === "minimum" ? liveInsuredRate : liveUninsuredRate;
  const effectiveRate = Math.max(1, Number((baseLiveRate + rateOffset).toFixed(2)));

  const rows = useMemo(
    () =>
      buildCityIncomeTable({
        contractRate: effectiveRate,
        downPaymentMode,
        amortizationYears,
      }),
    [effectiveRate, downPaymentMode, amortizationYears],
  );

  const customResult = useMemo(
    () =>
      calculateIncomeNeeded({
        homePrice: customPrice,
        contractRate: effectiveRate,
        downPaymentMode,
        amortizationYears,
      }),
    [customPrice, effectiveRate, downPaymentMode, amortizationYears],
  );

  const sortedHighest = [...rows].sort((a, b) => b.minimumAnnualIncome - a.minimumAnnualIncome);
  const highest = sortedHighest[0];
  const lowest = sortedHighest[sortedHighest.length - 1];

  const journalistStat = `As of ${asOfLabel}, qualifying for a benchmark Canadian home at today's ${effectiveRate.toFixed(2)}% 5-year fixed rate (OSFI stress-tested at ${highest.stressTestRate.toFixed(2)}%, ${downPaymentMode === "minimum" ? "minimum down" : "20% down"}, ${amortizationYears}-yr amort) requires ${cad(highest.minimumAnnualIncome)}/yr in ${highest.city.name} vs. ${cad(lowest.minimumAnnualIncome)}/yr in ${lowest.city.name} (LatestMortgageRates.ca/income-needed-to-buy-a-home-canada/).`;

  const copyStat = async () => {
    try {
      await navigator.clipboard.writeText(journalistStat);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-6">
      {/* Interactive Control Strip */}
      <section className="card-default p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Down Payment Tier
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDownPaymentMode("twenty_percent")}
                className={`px-3 py-2 rounded-lg text-sm font-semibold border transition ${
                  downPaymentMode === "twenty_percent"
                    ? "bg-teal-600 text-white border-teal-600"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-white"
                }`}
              >
                20% Down
              </button>
              <button
                type="button"
                onClick={() => setDownPaymentMode("minimum")}
                className={`px-3 py-2 rounded-lg text-sm font-semibold border transition ${
                  downPaymentMode === "minimum"
                    ? "bg-teal-600 text-white border-teal-600"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-white"
                }`}
              >
                Min. Down (CMHC)
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-1.5">
              Live 5-yr fixed base: <strong>{baseLiveRate.toFixed(2)}%</strong>
            </p>
          </div>

          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Rate Sensitivity Scenario
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "-0.50%", offset: -0.5 },
                { label: "Live Today", offset: 0 },
                { label: "+0.50%", offset: 0.5 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setRateOffset(opt.offset)}
                  className={`px-2 py-2 rounded-lg text-xs font-semibold border transition ${
                    rateOffset === opt.offset
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-1.5">
              Contract: <strong>{effectiveRate.toFixed(2)}%</strong> · Stress test:{" "}
              <strong>{highest.stressTestRate.toFixed(2)}%</strong>
            </p>
          </div>

          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Amortization Period
            </span>
            <div className="grid grid-cols-2 gap-2">
              {[25, 30].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setAmortizationYears(yr)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold border transition ${
                    amortizationYears === yr
                      ? "bg-teal-600 text-white border-teal-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-white"
                  }`}
                >
                  {yr} Years
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-1.5">
              30-yr insured applies to eligible first-time buyers / new builds
            </p>
          </div>
        </div>

        {/* Custom Home Price Quick Check */}
        <div className="rounded-xl bg-slate-900 text-white p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5">
            <label htmlFor="custom-home-price" className="block text-xs font-semibold uppercase tracking-wider text-teal-300 mb-1">
              Test Your Own Target Home Price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
              <input
                id="custom-home-price"
                type="number"
                min={150000}
                max={3000000}
                step={25000}
                value={customPrice}
                onChange={(e) => setCustomPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full pl-8 pr-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white font-bold focus:outline-none focus:border-teal-400"
              />
            </div>
          </div>
          <div className="md:col-span-7 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-lg bg-white/10 p-3">
              <p className="text-[11px] text-slate-300 uppercase">Min. Income</p>
              <p className="text-lg sm:text-xl font-bold text-teal-300 mt-0.5">
                {cad(customResult.minimumAnnualIncome)}
              </p>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <p className="text-[11px] text-slate-300 uppercase">Down Payment</p>
              <p className="text-lg sm:text-xl font-bold text-white mt-0.5">
                {cad(customResult.downPayment)}
              </p>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <p className="text-[11px] text-slate-300 uppercase">Est. Payment</p>
              <p className="text-lg sm:text-xl font-bold text-white mt-0.5">
                {cad(customResult.actualMonthlyPayment)}/mo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 15-City Live Qualification Table */}
      <section className="card-default overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Minimum Household Income Needed Across 15 Major Canadian Cities
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Uses illustrative reference home prices, 39% OSFI GDS ceiling, local property tax estimates, $150/mo heating, and {effectiveRate.toFixed(2)}% contract rate ({highest.stressTestRate.toFixed(2)}% stress test).
            </p>
          </div>
          <button
            type="button"
            onClick={copyStat}
            className="px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:border-teal-600 text-xs font-semibold text-slate-800 transition"
          >
            {copied ? "✓ Citation Copied" : "Copy Journalist Stat Line"}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50/70 text-left text-xs uppercase tracking-wide text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3 font-semibold">City</th>
                <th className="px-4 py-3 font-semibold text-right">Reference Price</th>
                <th className="px-4 py-3 font-semibold text-right">Down Payment</th>
                <th className="px-4 py-3 font-semibold text-right">Monthly Payment</th>
                <th className="px-5 py-3 font-semibold text-right text-teal-800">Min. Annual Income</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedHighest.map((row) => (
                <tr key={row.city.slug} className="hover:bg-teal-50/30 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    <a href={row.city.href} className="text-teal-700 hover:underline">
                      {row.city.name}, {row.city.province}
                    </a>
                  </td>
                  <td className="px-4 py-3.5 text-right text-slate-700">
                    {cad(row.homePrice)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-slate-600">
                    {cad(row.downPayment)}{" "}
                    <span className="text-xs text-slate-400">({row.downPaymentPercent.toFixed(0)}%)</span>
                  </td>
                  <td className="px-4 py-3.5 text-right text-slate-700">
                    {cad(row.actualMonthlyPayment)}/mo
                  </td>
                  <td className="px-5 py-3.5 text-right font-bold text-teal-700">
                    {cad(row.minimumAnnualIncome)}/yr
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
