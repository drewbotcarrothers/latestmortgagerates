"use client";

import { useMemo, useState } from "react";
import { buildRenewalWaveCohorts } from "@/lib/renewalWaveTracker";

function cad(value: number): string {
  return `$${Math.round(Math.abs(value)).toLocaleString("en-CA")}`;
}

function signedCad(value: number): string {
  const r = Math.round(value);
  if (r > 0) return `+$${r.toLocaleString("en-CA")}`;
  if (r < 0) return `-$${Math.abs(r).toLocaleString("en-CA")}`;
  return "$0";
}

export default function RenewalWaveCohortTool({
  postedRate,
  negotiatedRate,
  bestMarketRate,
  reportedN,
  asOfLabel,
}: {
  postedRate: number;
  negotiatedRate: number;
  bestMarketRate: number;
  reportedN: number;
  asOfLabel: string;
}) {
  const [balance, setBalance] = useState(450_000);
  const [amortYears, setAmortYears] = useState(20);
  const [copied, setCopied] = useState(false);

  const cohorts = useMemo(
    () =>
      buildRenewalWaveCohorts({
        balance,
        remainingAmortizationYears: amortYears,
        renewalTermYears: 5,
        postedRate,
        negotiatedRate,
        bestMarketRate,
      }),
    [balance, amortYears, postedRate, negotiatedRate, bestMarketRate],
  );

  const pandemicCohort = cohorts[0];
  const peak3YrCohort = cohorts[2];

  const statLine = `As of ${asOfLabel}, a Canadian homeowner renewing a ${cad(balance)} mortgage from a 2021–2022 2.09% 5-year fixed faces a ${signedCad(pandemicCohort.shock.negotiated.monthlyDelta)}/mo jump at the ${negotiatedRate.toFixed(2)}% negotiated median (vs. ${signedCad(pandemicCohort.shock.posted.monthlyDelta)}/mo if auto-renewing at the ${postedRate.toFixed(2)}% Big-5 posted median — a ${cad(pandemicCohort.shock.negotiated.termSavingsVsPosted)} 5-year loyalty tax), while 2023–2024 3-year fixed renewers at 5.49% see ${signedCad(peak3YrCohort.shock.negotiated.monthlyDelta)}/mo in payment relief (LatestMortgageRates.ca/mortgage-renewal-wave-tracker/).`;

  const copyCitation = async () => {
    try {
      await navigator.clipboard.writeText(statLine);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-6">
      <section className="card-default p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-6">
            <div className="flex justify-between items-center mb-1.5">
              <label htmlFor="wave-balance" className="text-sm font-semibold text-slate-800">
                Illustrative Renewal Mortgage Balance
              </label>
              <span className="text-base font-bold text-teal-700">{cad(balance)}</span>
            </div>
            <input
              id="wave-balance"
              type="range"
              min={200_000}
              max={1_200_000}
              step={25_000}
              value={balance}
              onChange={(e) => setBalance(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>$200k</span>
              <span>$450k</span>
              <span>$750k</span>
              <span>$1.2M</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="wave-amort" className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
              Remaining Amortization
            </label>
            <select
              id="wave-amort"
              value={amortYears}
              onChange={(e) => setAmortYears(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
            >
              {[15, 20, 22, 25].map((y) => (
                <option key={y} value={y}>
                  {y} years remaining
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex md:justify-end">
            <button
              type="button"
              onClick={copyCitation}
              className="w-full md:w-auto px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
            >
              {copied ? "✓ Journalist Stat Copied" : "Copy Renewal Wave Stat"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-50 rounded-xl p-3.5 border border-slate-200">
          <div>
            <span className="text-slate-500">Big-5 Posted Median:</span>{" "}
            <strong className="text-rose-700">{postedRate.toFixed(2)}%</strong>
          </div>
          <div>
            <span className="text-slate-500">Borrower Negotiated Median{reportedN ? ` (N=${reportedN})` : ""}:</span>{" "}
            <strong className="text-teal-700">{negotiatedRate.toFixed(2)}%</strong>
          </div>
          <div>
            <span className="text-slate-500">Best Switch Rate Today:</span>{" "}
            <strong className="text-emerald-700">{bestMarketRate.toFixed(2)}%</strong>
          </div>
        </div>
      </section>

      {/* 4-Cohort Stress Table */}
      <section className="card-default overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">
            2026–2027 Renewal Shock vs. Relief by Borrower Cohort ({cad(balance)}, {amortYears}-Yr Amort)
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Canadian semi-annual compounding. Compares monthly payment delta if auto-renewing at posted rates versus negotiating to today&apos;s borrower-reported median or switching lenders.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50/70 text-left text-xs uppercase tracking-wide text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3 font-semibold">Borrower Cohort</th>
                <th className="px-4 py-3 font-semibold text-right">Old Payment</th>
                <th className="px-4 py-3 font-semibold text-right">At Posted ({postedRate.toFixed(2)}%)</th>
                <th className="px-4 py-3 font-semibold text-right text-teal-800">
                  At Negotiated ({negotiatedRate.toFixed(2)}%)
                </th>
                <th className="px-4 py-3 font-semibold text-right text-emerald-800">
                  At Best Switch ({bestMarketRate.toFixed(2)}%)
                </th>
                <th className="px-5 py-3 font-semibold text-right">5-Yr Loyalty Tax Avoided</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {cohorts.map(({ spec, shock }) => {
                const badge =
                  spec.stressLevel === "High Shock"
                    ? "bg-rose-100 text-rose-800"
                    : spec.stressLevel === "Payment Relief"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800";
                return (
                  <tr key={spec.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-900">{spec.label}</p>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${badge}`}>
                          {spec.stressLevel}
                        </span>
                        <span className="text-xs text-slate-500">
                          Expiring ~{spec.typicalExpiringRate.toFixed(2)}%
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 max-w-xs">{spec.borrowerNote}</p>
                    </td>
                    <td className="px-4 py-4 text-right font-medium text-slate-700 whitespace-nowrap">
                      {cad(shock.oldMonthlyPayment)}/mo
                    </td>
                    <td className="px-4 py-4 text-right whitespace-nowrap">
                      <p className="font-semibold text-rose-700">{signedCad(shock.posted.monthlyDelta)}/mo</p>
                      <p className="text-xs text-slate-500">{cad(shock.posted.monthlyPayment)}/mo</p>
                    </td>
                    <td className="px-4 py-4 text-right whitespace-nowrap">
                      <p
                        className={`font-bold ${
                          shock.negotiated.monthlyDelta > 0 ? "text-amber-700" : "text-emerald-700"
                        }`}
                      >
                        {signedCad(shock.negotiated.monthlyDelta)}/mo
                      </p>
                      <p className="text-xs text-slate-500">{cad(shock.negotiated.monthlyPayment)}/mo</p>
                    </td>
                    <td className="px-4 py-4 text-right whitespace-nowrap">
                      <p
                        className={`font-bold ${
                          shock.bestMarket.monthlyDelta > 0 ? "text-teal-700" : "text-emerald-700"
                        }`}
                      >
                        {signedCad(shock.bestMarket.monthlyDelta)}/mo
                      </p>
                      <p className="text-xs text-slate-500">{cad(shock.bestMarket.monthlyPayment)}/mo</p>
                    </td>
                    <td className="px-5 py-4 text-right font-bold text-emerald-700 whitespace-nowrap">
                      {cad(shock.bestMarket.termSavingsVsPosted)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
