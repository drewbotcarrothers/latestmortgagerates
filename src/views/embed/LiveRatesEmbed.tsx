"use client";

import { useEffect, useState } from "react";
import primeConfig from "../../../config/prime_rate.json";
import { lenderCountLabel } from "@/lib/lenderCount";
import { publishedRates, type PublishedRate } from "@/lib/publishedRates";
import { rateSnapshot } from "@/lib/rateSnapshot";
import { countsTowardUninsuredHeadline } from "@/lib/uninsuredHeadline";

function pickLowest(
  rows: readonly PublishedRate[],
  predicate: (r: PublishedRate) => boolean
): PublishedRate | null {
  const matched = rows
    .filter((r) => typeof r.rate === "number" && r.rate > 0 && predicate(r))
    .sort((a, b) => a.rate - b.rate);
  return matched[0] ?? null;
}

export default function LiveRatesEmbed() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setDark(params.get("theme") === "dark");
  }, []);

  const fixed5Insured = pickLowest(
    publishedRates,
    (r) => r.term_months === 60 && r.rate_type === "fixed" && r.mortgage_type === "insured"
  );
  const fixed5Uninsured = pickLowest(
    publishedRates,
    (r) =>
      r.term_months === 60 &&
      r.rate_type === "fixed" &&
      countsTowardUninsuredHeadline(r as Parameters<typeof countsTowardUninsuredHeadline>[0])
  );
  const fixed3Best = pickLowest(
    publishedRates,
    (r) => r.term_months === 36 && r.rate_type === "fixed"
  );
  const var5Best = pickLowest(
    publishedRates,
    (r) => r.term_months === 60 && r.rate_type === "variable"
  );

  const items = [
    { label: "5-Yr Fixed (Insured)", row: fixed5Insured },
    { label: "5-Yr Fixed (Uninsured)", row: fixed5Uninsured },
    { label: "3-Yr Fixed (Best)", row: fixed3Best },
    { label: "5-Yr Variable (Best)", row: var5Best },
  ];

  return (
    <div
      className={`min-h-screen p-3 font-sans ${
        dark ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
      }`}
    >
      <div
        className={`mx-auto max-w-md rounded-xl border overflow-hidden shadow-sm ${
          dark ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"
        }`}
      >
        <div className="bg-gradient-to-r from-slate-900 to-teal-800 px-4 py-3 text-white flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-bold leading-tight">Canada Mortgage Rates</p>
            <p className="text-[11px] text-teal-200">
              Updated {rateSnapshot.asOfLabel} · {lenderCountLabel} lenders
            </p>
          </div>
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-teal-100">
            Prime {primeConfig.prime_rate.toFixed(2)}%
          </span>
        </div>

        <ul className={`divide-y ${dark ? "divide-slate-800" : "divide-slate-100"}`}>
          {items.map((item) => (
            <li key={item.label} className="px-4 py-2.5 flex items-center justify-between gap-3">
              <div>
                <p className={`text-xs font-semibold ${dark ? "text-slate-200" : "text-slate-800"}`}>
                  {item.label}
                </p>
                <p className={`text-[11px] ${dark ? "text-slate-400" : "text-slate-500"}`}>
                  {item.row?.lender_name ?? "Canadian lender"}
                </p>
              </div>
              <p className={`text-lg font-bold ${dark ? "text-teal-400" : "text-teal-700"}`}>
                {item.row ? `${item.row.rate.toFixed(2)}%` : "N/A"}
              </p>
            </li>
          ))}
        </ul>

        <div
          className={`px-4 py-2.5 text-center text-[11px] border-t ${
            dark
              ? "bg-slate-950/60 border-slate-800 text-slate-400"
              : "bg-slate-50 border-slate-100 text-slate-500"
          }`}
        >
          Live Canadian mortgage rates via{" "}
          <a
            href="https://latestmortgagerates.ca/"
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold hover:underline ${dark ? "text-teal-300" : "text-teal-700"}`}
          >
            LatestMortgageRates.ca
          </a>
        </div>
      </div>
    </div>
  );
}
