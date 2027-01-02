"use client";

import type { MarketPulseModel } from "@/lib/homepageEngagement";

interface MarketPulseBarProps {
  pulse: MarketPulseModel;
  onPulseClick: (destination: "boc_preview" | "prime_rate" | "market_drivers") => void;
}

export default function MarketPulseBar({ pulse, onPulseClick }: MarketPulseBarProps) {
  const bondDeltaLabel =
    pulse.bondChange30dBps == null
      ? null
      : pulse.bondChange30dBps === 0
        ? "flat 30d"
        : pulse.bondChange30dBps > 0
          ? `+${pulse.bondChange30dBps} bps 30d`
          : `${pulse.bondChange30dBps} bps 30d`;

  return (
    <section
      aria-label="Live Canadian mortgage market indicators"
      className="mt-4 rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-3 shadow-xs"
    >
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-[0.8125rem]">
          <a
            href={pulse.previewHref}
            onClick={() => onPulseClick("boc_preview")}
            className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 font-semibold text-teal-900 transition hover:bg-teal-100"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden="true" />
            <span>
              Next BoC Decision: {pulse.nextDecisionLabel}
              {pulse.daysUntilDecision != null ? ` (${pulse.daysUntilDecision}d)` : ""}
            </span>
          </a>

          <a
            href="/prime-rate/"
            onClick={() => onPulseClick("prime_rate")}
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-teal-700 hover:underline"
          >
            <span className="text-slate-500">BoC</span>
            <strong className="font-bold tabular-nums text-slate-900">{pulse.bocPolicyRate.toFixed(2)}%</strong>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-500">Prime</span>
            <strong className="font-bold tabular-nums text-slate-900">{pulse.primeRate.toFixed(2)}%</strong>
          </a>

          <a
            href={pulse.driversHref}
            onClick={() => onPulseClick("market_drivers")}
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-teal-700 hover:underline"
          >
            <span className="text-slate-500">5-Yr GoC Bond</span>
            <strong className="font-bold tabular-nums text-slate-900">{pulse.bondYield5y.toFixed(2)}%</strong>
            {bondDeltaLabel ? (
              <span className="rounded bg-white px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-slate-600 ring-1 ring-slate-200">
                {bondDeltaLabel}
              </span>
            ) : null}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <a
            href={pulse.previewHref}
            onClick={() => onPulseClick("boc_preview")}
            className="text-teal-700 hover:text-teal-900 hover:underline"
          >
            Jan 27 Preview →
          </a>
          <a
            href={pulse.driversHref}
            onClick={() => onPulseClick("market_drivers")}
            className="text-slate-700 hover:text-slate-950 hover:underline"
          >
            Live Bond Tracker →
          </a>
        </div>
      </div>
    </section>
  );
}
