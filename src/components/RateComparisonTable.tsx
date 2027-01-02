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

export function tableRateKey(rate: TableRate): string {
  return `${rate.lender_slug}-${rate.term_months}-${rate.rate_type}-${rate.mortgage_type}-${rate.rate.toFixed(2)}`;
}

interface RateComparisonTableProps {
  rates: TableRate[];
  summary: string;
  showAllLabel: string | null;
  principal?: number;
  selectedCompareKeys?: readonly string[];
  onToggleCompare?: (rate: TableRate) => void;
  onShowAll: () => void;
  onLenderClick: (rate: TableRate) => void;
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
  const typeLabel = rate.rate_type === "variable" ? "Variable" : "Fixed";
  const downLabel = mortgageTypeShortLabel(rate.mortgage_type);
  const estMonthly = formatWholeMonthly(computeMonthlyPayment(principal, rate.rate));

  if (layout === "card") {
    return (
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 border-b border-slate-100 py-3.5 last:border-b-0">
        <a href={href} onClick={() => onLenderClick(rate)} className="inline-flex min-w-0 items-center gap-2.5 font-semibold text-slate-900">
          <LenderLogo lenderSlug={rate.lender_slug} size="sm" showText={false} loading="lazy" />
          <span className="truncate">{rate.lender_name}</span>
        </a>
        <div className="text-right">
          <div className="text-lg font-extrabold tabular-nums tracking-tight text-slate-900">
            {rate.rate.toFixed(2)}%
          </div>
          <div className="text-xs tabular-nums text-slate-500">~{estMonthly}</div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <span>{term} {typeLabel}</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>{downLabel}</span>
        </div>
        <div className="flex items-center justify-end gap-3 text-xs">
          {onToggleCompare ? (
            <button
              type="button"
              disabled={compareDisabled && !isCompared}
              aria-pressed={isCompared}
              onClick={() => onToggleCompare(rate)}
              className={`font-medium transition ${
                isCompared
                  ? "text-slate-900 underline"
                  : "text-slate-500 hover:text-slate-900 disabled:opacity-40"
              }`}
            >
              {isCompared ? "Pinned" : "Compare"}
            </button>
          ) : null}
          <a
            href={href}
            onClick={() => onLenderClick(rate)}
            className="font-semibold text-teal-700 hover:text-teal-900 hover:underline"
          >
            Details →
          </a>
        </div>
      </div>
    );
  }

  return (
    <tr className="border-b border-slate-100 transition-colors hover:bg-slate-50/80 last:border-b-0">
      <td className="py-3.5 pl-4 pr-3">
        <a
          href={href}
          onClick={() => onLenderClick(rate)}
          className="inline-flex min-w-0 items-center gap-3 font-semibold text-slate-900 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          <LenderLogo lenderSlug={rate.lender_slug} size="sm" showText={false} loading="lazy" />
          <span className="truncate">{rate.lender_name}</span>
        </a>
      </td>
      <td className="px-3 py-3.5 text-sm text-slate-600">
        {term} {typeLabel}
      </td>
      <td className="px-3 py-3.5 text-xs font-medium text-slate-500">
        {downLabel}
      </td>
      <td className="px-3 py-3.5 text-base font-extrabold tabular-nums tracking-tight text-emerald-700">
        {rate.rate.toFixed(2)}%
      </td>
      <td className="px-3 py-3.5 text-sm font-medium tabular-nums text-slate-700">
        {estMonthly}
      </td>
      <td className="py-3.5 pl-3 pr-4 text-right">
        <div className="inline-flex items-center gap-4">
          {onToggleCompare ? (
            <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900">
              <input
                type="checkbox"
                checked={isCompared}
                disabled={compareDisabled && !isCompared}
                onChange={() => onToggleCompare(rate)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-slate-900 focus:ring-teal-600 disabled:opacity-40"
              />
              <span>Compare</span>
            </label>
          ) : null}
          <a
            href={href}
            onClick={() => onLenderClick(rate)}
            className="text-xs font-semibold text-teal-700 hover:text-teal-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            Details →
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
  selectedCompareKeys = [],
  onToggleCompare,
  onShowAll,
  onLenderClick,
}: RateComparisonTableProps) {
  const compareFull = selectedCompareKeys.length >= 2;

  return (
    <div>
      <div className="hidden md:block">
        <table className="w-full border-collapse">
          <caption className="sr-only">Published Canadian mortgage rates, lowest first. {INSURED_UNINSURED_EXPLANATION}</caption>
          <thead>
            <tr className="border-y border-slate-200 bg-slate-50/70 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <th scope="col" className="py-2.5 pl-4 pr-3">Lender</th>
              <th scope="col" className="px-3 py-2.5">Product</th>
              <th scope="col" className="px-3 py-2.5">Down payment</th>
              <th scope="col" className="px-3 py-2.5">Rate</th>
              <th scope="col" className="px-3 py-2.5">Est. Monthly ({formatShortPrincipal(principal)})</th>
              <th scope="col" className="py-2.5 pl-3 pr-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rates.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-sm text-slate-500">
                  No rates match these filters.
                </td>
              </tr>
            ) : (
              rates.map((rate, index) => (
                <RateRow
                  key={`${tableRateKey(rate)}-${index}`}
                  rate={rate}
                  principal={principal}
                  isCompared={selectedCompareKeys.includes(tableRateKey(rate))}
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

      <div className="divide-y divide-slate-100 md:hidden">
        {rates.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">No rates match these filters.</p>
        ) : (
          rates.map((rate, index) => (
            <RateRow
              key={`m-${tableRateKey(rate)}-${index}`}
              rate={rate}
              principal={principal}
              isCompared={selectedCompareKeys.includes(tableRateKey(rate))}
              compareDisabled={compareFull}
              onToggleCompare={onToggleCompare}
              layout="card"
              onLenderClick={onLenderClick}
            />
          ))
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
        <p className="text-xs text-slate-500">
          {summary} {INSURED_UNINSURED_EXPLANATION}
        </p>
        {showAllLabel ? (
          <button
            type="button"
            onClick={onShowAll}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {showAllLabel}
          </button>
        ) : null}
      </div>
    </div>
  );
}
