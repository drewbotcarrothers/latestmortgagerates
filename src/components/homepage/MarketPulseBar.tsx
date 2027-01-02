"use client";

import type { MarketPulseModel } from "@/lib/homepageEngagement";

interface MarketPulseBarProps {
  pulse: MarketPulseModel;
  tone?: "dark" | "light";
  onPulseClick: (destination: "boc_preview" | "prime_rate" | "market_drivers") => void;
}

export default function MarketPulseBar({
  pulse,
  tone = "dark",
  onPulseClick,
}: MarketPulseBarProps) {
  const bondDeltaLabel =
    pulse.bondChange30dBps == null
      ? null
      : pulse.bondChange30dBps === 0
        ? "flat 30d"
        : pulse.bondChange30dBps > 0
          ? `+${pulse.bondChange30dBps} bps`
          : `${pulse.bondChange30dBps} bps`;

  if (tone === "dark") {
    return (
      <div
        aria-label="Live Canadian mortgage market indicators"
        className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs text-slate-300"
      >
        <a
          href="/prime-rate/"
          onClick={() => onPulseClick("prime_rate")}
          className="inline-flex items-center gap-1.5 hover:text-white"
        >
          <span className="text-slate-400">BoC Overnight</span>
          <strong className="font-semibold tabular-nums text-white">{pulse.bocPolicyRate.toFixed(2)}%</strong>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="text-slate-400">Prime</span>
          <strong className="font-semibold tabular-nums text-white">{pulse.primeRate.toFixed(2)}%</strong>
        </a>

        <a
          href={pulse.driversHref}
          onClick={() => onPulseClick("market_drivers")}
          className="inline-flex items-center gap-1.5 hover:text-white"
        >
          <span className="text-slate-400">5-Yr GoC Bond</span>
          <strong className="font-semibold tabular-nums text-white">{pulse.bondYield5y.toFixed(2)}%</strong>
          {bondDeltaLabel ? (
            <span className="text-slate-400 tabular-nums">({bondDeltaLabel})</span>
          ) : null}
        </a>

        <a
          href={pulse.previewHref}
          onClick={() => onPulseClick("boc_preview")}
          className="inline-flex items-center gap-1.5 font-medium text-teal-200 hover:text-white hover:underline lg:ml-auto"
        >
          <span>
            Next BoC decision: {pulse.nextDecisionLabel}
            {pulse.daysUntilDecision != null ? ` (in ${pulse.daysUntilDecision}d)` : ""} →
          </span>
        </a>
      </div>
    );
  }

  return (
    <div
      aria-label="Live Canadian mortgage market indicators"
      className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 py-2.5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <a href="/prime-rate/" onClick={() => onPulseClick("prime_rate")} className="hover:text-slate-900">
          BoC <strong className="font-semibold tabular-nums text-slate-900">{pulse.bocPolicyRate.toFixed(2)}%</strong> · Prime{" "}
          <strong className="font-semibold tabular-nums text-slate-900">{pulse.primeRate.toFixed(2)}%</strong>
        </a>
        <a href={pulse.driversHref} onClick={() => onPulseClick("market_drivers")} className="hover:text-slate-900">
          5-Yr Bond <strong className="font-semibold tabular-nums text-slate-900">{pulse.bondYield5y.toFixed(2)}%</strong>
          {bondDeltaLabel ? ` (${bondDeltaLabel})` : ""}
        </a>
      </div>
      <a href={pulse.previewHref} onClick={() => onPulseClick("boc_preview")} className="font-semibold text-teal-700 hover:underline">
        Next BoC decision: {pulse.nextDecisionLabel} →
      </a>
    </div>
  );
}
