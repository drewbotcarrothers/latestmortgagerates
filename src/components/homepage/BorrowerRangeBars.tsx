"use client";

import { useMemo, useState } from "react";
import { gradeInlineRenewalOffer, type InlineRenewalGrade } from "@/lib/homepageEngagement";
import { big5GapLabel, PAYMENT_PRINCIPAL, type RangeBarModel } from "@/lib/homepageRates";
import { communityRates } from "@/lib/communityRates";

interface BorrowerRangeBarsProps {
  bars: RangeBarModel[];
  principal?: number;
  onRenewalClick: () => void;
  onInlineGrade?: (grade: InlineRenewalGrade, rateType: "fixed" | "variable") => void;
}

const GRADE_BADGE_STYLES: Record<InlineRenewalGrade["tone"], string> = {
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-900",
  teal: "border-teal-200 bg-teal-50 text-teal-900",
  amber: "border-amber-200 bg-amber-50 text-amber-950",
  rose: "border-rose-200 bg-rose-50 text-rose-900",
};

const GRADE_PILL_STYLES: Record<InlineRenewalGrade["tone"], string> = {
  emerald: "bg-emerald-600 text-white",
  teal: "bg-teal-600 text-white",
  amber: "bg-amber-600 text-white",
  rose: "bg-rose-600 text-white",
};

export default function BorrowerRangeBars({
  bars,
  principal = PAYMENT_PRINCIPAL,
  onRenewalClick,
  onInlineGrade,
}: BorrowerRangeBarsProps) {
  const [offerInput, setOfferInput] = useState("");
  const [offerType, setOfferType] = useState<"fixed" | "variable">("fixed");
  const [submittedRate, setSubmittedRate] = useState<number | null>(null);

  const activeBar = bars.find((bar) => bar.rateType === offerType) ?? bars[0];

  const gradeResult = useMemo(() => {
    if (submittedRate == null || !activeBar?.reported || activeBar.lowest == null) return null;
    return gradeInlineRenewalOffer({
      offeredRate: submittedRate,
      rateType: offerType,
      medianRate: activeBar.reported.rate,
      lowestRate: activeBar.lowest,
      principal,
    });
  }, [submittedRate, activeBar, offerType, principal]);

  const handleGradeSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = Number(offerInput.trim().replace("%", ""));
    if (!Number.isFinite(parsed) || parsed < 1.5 || parsed > 12 || !activeBar?.reported || activeBar.lowest == null) {
      setSubmittedRate(null);
      return;
    }
    setSubmittedRate(parsed);
    const result = gradeInlineRenewalOffer({
      offeredRate: parsed,
      rateType: offerType,
      medianRate: activeBar.reported.rate,
      lowestRate: activeBar.lowest,
      principal,
    });
    if (result) onInlineGrade?.(result, offerType);
  };

  return (
    <section
      aria-labelledby="getting-heading"
      className="mt-6 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm sm:px-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-7 gap-y-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">What Canadians are actually getting</p>
          <h2 id="getting-heading" className="mt-1.5 text-xl font-bold tracking-tight text-slate-900">
            Published specials versus borrower-reported medians
          </h2>
          <p className="mt-1.5 text-[0.8125rem] text-slate-500">
            Last 30 days · aggregates {communityRates.attribution}
          </p>
        </div>
        <a
          href="/tools/renewal-offer-checker/"
          onClick={onRenewalClick}
          className="max-w-sm text-sm font-semibold leading-snug text-cyan-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
        >
          Got a renewal offer? Check if it beats what Canadians are getting →
        </a>
      </div>

      <div className="mt-4 grid gap-5">
        {bars.map((bar) => {
          const gap = big5GapLabel(bar.gap);
          return (
            <article key={bar.rateType} aria-label={`${bar.title} range`}>
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <h3 className="text-[0.9375rem] font-bold tracking-tight text-slate-900">{bar.title}</h3>
                {gap ? <p className="text-right text-[0.8125rem] font-bold text-emerald-700">{gap}</p> : null}
              </div>
              {bar.reported ? (
                <p className="mb-2.5 flex flex-wrap items-baseline gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 self-center rounded-full bg-cyan-600 shadow-[0_0_0_3px_white,0_0_0_5px_#0891b2]"
                    aria-hidden="true"
                  />
                  <strong className="text-xl font-extrabold tabular-nums tracking-tight text-cyan-800">
                    {bar.reported.label}
                  </strong>
                  <span className="text-[0.8125rem] font-medium text-slate-600">
                    Borrower-reported median (n={bar.reported.n}
                    {bar.reported.smallSample ? ", small sample" : ""})
                  </span>
                </p>
              ) : (
                <p className="mb-2.5 text-sm text-slate-500">Not enough 30-day reports to publish a median.</p>
              )}
              <div className="relative">
                <div className="h-2.5 rounded-full bg-gradient-to-r from-emerald-300 via-slate-200 to-red-300" />
                {bar.markerPercent != null ? (
                  <div
                    className="absolute top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-cyan-600 shadow-[0_0_0_2px_#0891b2,0_2px_6px_rgba(15,23,42,0.18)]"
                    style={{ left: `${bar.markerPercent}%` }}
                    title={`${bar.reported?.label ?? ""} borrower-reported median`}
                  />
                ) : null}
              </div>
              <div className="mt-2.5 flex justify-between gap-4 text-xs leading-snug text-slate-500">
                <div>
                  <strong className="block text-[0.9375rem] font-extrabold tabular-nums tracking-tight text-slate-900">
                    {bar.lowestLabel ?? "—"}
                  </strong>
                  Lowest published special
                </div>
                <div className="text-right">
                  <strong className="block text-[0.9375rem] font-extrabold tabular-nums tracking-tight text-slate-900">
                    {bar.big5Label ?? "—"}
                  </strong>
                  Big Five posted median
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Inline 1-field Renewal Offer Grader */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/90 p-3.5 sm:p-4">
        <form onSubmit={handleGradeSubmit} className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <label htmlFor="inline-offer-rate" className="block text-sm font-bold text-slate-900">
              Instant Renewal Offer Check
            </label>
            <p className="text-xs text-slate-600">
              Enter your lender&apos;s quoted 5-year rate to grade it against Canada&apos;s 30-day median right here.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Offer rate type"
              value={offerType}
              onChange={(event) => {
                const next = event.target.value as "fixed" | "variable";
                setOfferType(next);
              }}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
            >
              <option value="fixed">5-Yr Fixed</option>
              <option value="variable">5-Yr Variable</option>
            </select>
            <div className="relative">
              <input
                id="inline-offer-rate"
                type="number"
                inputMode="decimal"
                step="0.01"
                min="1.5"
                max="12"
                placeholder="e.g. 4.69"
                value={offerInput}
                onChange={(event) => setOfferInput(event.target.value)}
                className="w-28 rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-7 text-sm font-semibold tabular-nums text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
              />
              <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                %
              </span>
            </div>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
            >
              Grade my offer
            </button>
          </div>
        </form>

        {gradeResult ? (
          <div
            className={`mt-3 flex flex-col justify-between gap-3 rounded-xl border p-3 sm:flex-row sm:items-center ${GRADE_BADGE_STYLES[gradeResult.tone]}`}
            role="status"
          >
            <div className="flex items-start gap-3">
              <span
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-base font-extrabold ${GRADE_PILL_STYLES[gradeResult.tone]}`}
              >
                {gradeResult.grade}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold">{gradeResult.headline}</p>
                <p className="mt-0.5 text-xs opacity-90">{gradeResult.detail}</p>
              </div>
            </div>
            <a
              href={gradeResult.checkerHref}
              onClick={onRenewalClick}
              className="shrink-0 rounded-lg bg-white px-3 py-2 text-center text-xs font-bold text-slate-900 shadow-sm ring-1 ring-slate-300 transition hover:bg-slate-50"
            >
              Full breakdown &amp; grade card →
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
