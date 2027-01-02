"use client";

import { computeMonthlyPayment, formatShortPrincipal } from "@/lib/homepageEngagement";
import { INSURED_UNINSURED_EXPLANATION, mortgageTypeShortLabel } from "@/lib/mortgageTypeCopy";
import { PAYMENT_PRINCIPAL, termChipLabel } from "@/lib/homepageRates";
import LenderLogo from "./LenderLogo";

export interface TableRate {
  lender_name: string;
  lender_slug: string;
  term_months: number;
  rate_type: string;
  rate: number;
  mortgage_type: string;
}

interface RateComparisonTableProps {
  rates: TableRate[];
  summary: string;
  showAllLabel: string | null;
  principal?: number;
  selectedCompareSlugs?: readonly string[];
  onToggleCompare?: (rate: TableRate) => void;
  onShowAll: () => void;
  onLenderClick: (rate: TableRate) => void;
}

function typeBadge(type: string) {
  const variable = type === "variable";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${
        variable
          ? "border-teal-200 bg-teal-50 text-teal-800"
          : "border-emerald-200 bg-emerald-50 text-emerald-800"
      }`}
    >
      {variable ? "Variable" : "Fixed"}
    </span>
  );
}

function downBadge(type: string) {
  const insured = type === "insured";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${
        insured
          ? "border-amber-200 bg-amber-50 text-amber-800"
          : "border-slate-200 bg-slate-50 text-slate-600"
      }`}
    >
      {mortgageTypeShortLabel(type)}
    </span>
  );
}

function formatWholeMonthly(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-CA")}/mo`;
}

function RateRow({
  rate,
  principal,
  isCompared,
  compareDisabled,
  onToggleCompare,
  onLenderClick,
  layout,
}: {
  rate: TableRate;
  principal: number;
  isCompared: boolean;
  compareDisabled: boolean;
  onToggleCompare?: (rate: TableRate) => void;
  onLenderClick: (rate: TableRate) => void;
  layout: "table" | "card";
}) {
  const href = `/lenders/${rate.lender_slug}/`;
  const term = termChipLabel(rate.term_months);
  const estMonthly = formatWholeMonthly(computeMonthlyPayment(principal, rate.rate));

  if (layout === "card") {
    return (
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 border-b border-slate-200 px-2 py-3">
        <a href={href} onClick={() => onLenderClick(rate)} className="inline-flex min-w-0 items-center gap-2 font-semibold text-slate-900">
          <LenderLogo lenderSlug={rate.lender_slug} size="sm" showText={false} loading="lazy" />
          <span className="truncate">{rate.lender_name}</span>
        </a>
        <div className="text-right">
          <div className="text-[1.0625rem] font-extrabold tabular-nums tracking-tight text-emerald-700">
            {rate.rate.toFixed(2)}%
          </div>
          <div className="text-[11px] font-medium tabular-nums text-slate-500">~{estMonthly}</div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center rounded-full border border-slate-200 px-2 py-0.5 text-xs text-slate-600">
            {term} {rate.rate_type === "variable" ? "Variable" : "Fixed"}
          </span>
          {downBadge(rate.mortgage_type)}
        </div>
        <div className="flex items-center justify-end gap-1.5">
          {onToggleCompare ? (
            <button
              type="button"
              disabled={compareDisabled && !isCompared}
              aria-pressed={isCompared}
              onClick={() => onToggleCompare(rate)}
              className={`rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${
                isCompared
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-400 disabled:opacity-40"
              }`}
            >
              {isCompared ? "Pinned" : "Compare"}
            </button>
          ) : null}
          <a
            href={href}
            onClick={() => onLenderClick(rate)}
            className="rounded-lg border border-cyan-200 bg-teal-50 px-3 py-1.5 text-[0.8125rem] font-semibold text-cyan-900 hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
          >
            View
          </a>
        </div>
      </div>
    );
  }

  return (
    <tr className="border-b border-slate-200 hover:bg-slate-50">
      <td className="px-4 py-3">
        <a
          href={href}
          onClick={() => onLenderClick(rate)}
          className="inline-flex min-w-0 items-center gap-2.5 font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
        >
          <LenderLogo lenderSlug={rate.lender_slug} size="sm" showText={false} loading="lazy" />
          <span className="truncate">{rate.lender_name}</span>
        </a>
      </td>
      <td className="px-4 py-3">
        <span className="inline-flex items-center gap-2 text-slate-600">
          {term} {typeBadge(rate.rate_type)}
        </span>
      </td>
      <td className="px-4 py-3">{downBadge(rate.mortgage_type)}</td>
      <td className="px-4 py-3 text-[1.0625rem] font-extrabold tabular-nums tracking-tight text-emerald-700">
        {rate.rate.toFixed(2)}%
      </td>
      <td className="px-4 py-3 text-sm font-semibold tabular-nums text-slate-700">
        {estMonthly}
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          {onToggleCompare ? (
            <button
              type="button"
              disabled={compareDisabled && !isCompared}
              aria-pressed={isCompared}
              onClick={() => onToggleCompare(rate)}
              className={`inline-flex items-center rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 ${
                isCompared
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900 disabled:opacity-40"
              }`}
            >
              {isCompared ? "✓ Pinned" : "+ Compare"}
            </button>
          ) : null}
          <a
            href={href}
            onClick={() => onLenderClick(rate)}
            className="inline-flex items-center rounded-lg border border-cyan-200 bg-teal-50 px-3 py-1.5 text-[0.8125rem] font-semibold text-cyan-900 hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
          >
            View
          </a>
        </div>
      </td>
    </tr>
  );
}

export default function RateComparisonTable({
  rates,
  summary,
  showAllLabel,
  principal = PAYMENT_PRINCIPAL,
  selectedCompareSlugs = [],
  onToggleCompare,
  onShowAll,
  onLenderClick,
}: RateComparisonTableProps) {
  const compareFull = selectedCompareSlugs.length >= 2;

  return (
    <div>
      <div className="hidden md:block">
        <table className="w-full border-collapse">
          <caption className="sr-only">Published Canadian mortgage rates, lowest first. {INSURED_UNINSURED_EXPLANATION}</caption>
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold text-slate-600">
              <th scope="col" className="px-4 py-2.5">Lender</th>
              <th scope="col" className="px-4 py-2.5">Term / Type</th>
              <th scope="col" className="px-4 py-2.5">Down payment</th>
              <th scope="col" className="px-4 py-2.5">Rate</th>
              <th scope="col" className="px-4 py-2.5">Est. Monthly ({formatShortPrincipal(principal)})</th>
              <th scope="col" className="px-4 py-2.5">Action</th>
            </tr>
          </thead>
          <tbody>
            {rates.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                  No rates match these filters.
                </td>
              </tr>
            ) : (
              rates.map((rate, index) => (
                <RateRow
                  key={`${rate.lender_slug}-${rate.term_months}-${rate.rate_type}-${rate.mortgage_type}-${rate.rate}-${index}`}
                  rate={rate}
                  principal={principal}
                  isCompared={selectedCompareSlugs.includes(rate.lender_slug)}
                  compareDisabled={compareFull}
                  onToggleCompare={onToggleCompare}
                  layout="table"
                  onLenderClick={onLenderClick}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="px-2 md:hidden">
        {rates.length === 0 ? (
          <p className="px-2 py-10 text-center text-slate-500">No rates match these filters.</p>
        ) : (
          rates.map((rate, index) => (
            <RateRow
              key={`m-${rate.lender_slug}-${rate.term_months}-${rate.rate_type}-${rate.mortgage_type}-${rate.rate}-${index}`}
              rate={rate}
              principal={principal}
              isCompared={selectedCompareSlugs.includes(rate.lender_slug)}
              compareDisabled={compareFull}
              onToggleCompare={onToggleCompare}
              layout="card"
              onLenderClick={onLenderClick}
            />
          ))
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 px-4 py-3.5">
        <p className="text-[0.8125rem] text-slate-500">
          {summary} {INSURED_UNINSURED_EXPLANATION}
        </p>
        {showAllLabel ? (
          <button
            type="button"
            onClick={onShowAll}
            className="inline-flex items-center justify-center rounded-lg border border-cyan-200 bg-white px-4 py-2 text-sm font-semibold text-cyan-900 hover:bg-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
          >
            {showAllLabel}
          </button>
        ) : null}
      </div>
    </div>
  );
}
