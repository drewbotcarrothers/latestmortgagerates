"use client";

import { useState } from "react";
import {
  computeMonthlyPayment,
  formatShortPrincipal,
  PAYMENT_PRESETS,
} from "@/lib/homepageEngagement";
import type { PaymentHookModel } from "@/lib/homepageRates";
import { formatCad } from "@/lib/homepageRates";

interface PaymentHookProps {
  hook: PaymentHookModel;
  variableOption?: {
    rate: number;
    lenderName: string;
    mortgageTypeLabel: string;
  } | null;
  principal: number;
  onPrincipalChange: (principal: number) => void;
  onInteract?: (meta: { control: "preset" | "rate_type"; principal: number; rateType: "fixed" | "variable" }) => void;
  onCalculatorClick: (source: "payment_hook" | "hero") => void;
}

export default function PaymentHook({
  hook,
  variableOption,
  principal,
  onPrincipalChange,
  onInteract,
  onCalculatorClick,
}: PaymentHookProps) {
  const [mode, setMode] = useState<"fixed" | "variable">("fixed");

  const activeRate = mode === "variable" && variableOption ? variableOption.rate : hook.rate;
  const activeLender = mode === "variable" && variableOption ? variableOption.lenderName : hook.lenderName;
  const activeMortgageType =
    mode === "variable" && variableOption ? variableOption.mortgageTypeLabel : hook.mortgageTypeLabel;
  const activeRateLabel = `${activeRate.toFixed(2)}%`;
  const monthly = computeMonthlyPayment(principal, activeRate, hook.years);
  const monthlyLabel = formatCad(monthly);

  return (
    <aside
      aria-label="Interactive sample monthly payment"
      className="relative z-10 -mt-8 rounded-[14px] border border-slate-200 bg-white p-4 shadow-md sm:p-5"
    >
      <div className="flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex min-w-0 items-start gap-3.5">
          <div
            className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-cyan-50 text-cyan-800"
            aria-hidden="true"
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5 12 4l9 6.5M5 10v9h14v-9M9 19v-5h6v5" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-slate-900">
              On a {formatCad(principal).replace(".00", "")} mortgage{" "}
              <span className="whitespace-nowrap">({hook.years}-yr amort.)</span>,{" "}
              <a
                href="/tools/mortgage-calculator/"
                onClick={() => onCalculatorClick("hero")}
                className="rounded-sm font-extrabold text-cyan-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
              >
                {activeRateLabel}
              </a>{" "}
              is ~
              <strong className="whitespace-nowrap font-extrabold tabular-nums text-cyan-800">
                {monthlyLabel}/mo
              </strong>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Lowest published 5-year {mode} from {activeLender}, {activeMortgageType}. Canadian semi-annual
              compounding. Updates table payments below.
            </p>
          </div>
        </div>

        <a
          href="/tools/mortgage-calculator/"
          onClick={() => onCalculatorClick("payment_hook")}
          className="btn-primary w-full shrink-0 sm:w-auto"
        >
          Full calculator →
        </a>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Mortgage amount presets">
          <span className="mr-1 text-xs font-semibold text-slate-500">Mortgage size:</span>
          {PAYMENT_PRESETS.map((preset) => {
            const active = principal === preset;
            return (
              <button
                key={preset}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  onPrincipalChange(preset);
                  onInteract?.({ control: "preset", principal: preset, rateType: mode });
                }}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-300 hover:bg-cyan-50/60"
                }`}
              >
                {formatShortPrincipal(preset)}
              </button>
            );
          })}
        </div>

        {variableOption ? (
          <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-0.5" role="group" aria-label="Rate type">
            {(["fixed", "variable"] as const).map((option) => {
              const active = mode === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setMode(option);
                    onInteract?.({ control: "rate_type", principal, rateType: option });
                  }}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 ${
                    active ? "bg-teal-700 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  5-Yr {option === "fixed" ? "Fixed" : "Variable"}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    </aside>
  );
}
