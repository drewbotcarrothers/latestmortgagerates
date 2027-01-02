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
  const activeRateLabel = `${activeRate.toFixed(2)}%`;
  const monthly = computeMonthlyPayment(principal, activeRate, hook.years);
  const monthlyLabel = formatCad(monthly);

  return (
    <div
      aria-label="Interactive monthly payment estimate"
      className="flex flex-col gap-3 border-b border-slate-200 pb-4 lg:flex-row lg:items-center lg:justify-between lg:gap-4"
    >
      <div className="flex flex-wrap items-center gap-2.5 lg:flex-nowrap">
        <div className="flex items-center gap-1" role="group" aria-label="Mortgage amount presets">
          <span className="mr-1 whitespace-nowrap text-xs font-medium text-slate-500">Mortgage size</span>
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
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  active
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200/80"
                }`}
              >
                {formatShortPrincipal(preset)}
              </button>
            );
          })}
        </div>

        {variableOption ? (
          <div className="inline-flex shrink-0 rounded-md bg-slate-100 p-0.5" role="group" aria-label="Rate type">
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
                  className={`rounded px-2.5 py-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    active ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {option === "fixed" ? "Fixed" : "Variable"}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 sm:text-sm lg:flex-nowrap">
        <span className="whitespace-nowrap">
          Lowest 5-yr {mode} (
          <a
            href="/tools/mortgage-calculator/"
            onClick={() => onCalculatorClick("hero")}
            className="font-semibold text-slate-900 hover:text-teal-700 hover:underline"
          >
            {activeRateLabel}
          </a>
          ):{" "}
          <strong className="font-bold tabular-nums text-slate-900">~{monthlyLabel}/mo</strong>
          <span className="ml-1 text-xs text-slate-400">({hook.years}-yr)</span>
        </span>
        <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
        <a
          href="/tools/mortgage-calculator/"
          onClick={() => onCalculatorClick("payment_hook")}
          className="whitespace-nowrap text-xs font-semibold text-teal-700 hover:text-teal-900 hover:underline"
        >
          Full calculator →
        </a>
      </div>
    </div>
  );
}
