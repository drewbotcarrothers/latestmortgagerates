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
  emerald: "border-emerald-200 bg-emerald-50/70 text-emerald-950",
  teal: "border-teal-200 bg-teal-50/70 text-teal-950",
  amber: "border-amber-200 bg-amber-50/70 text-amber-950",
  rose: "border-rose-200 bg-rose-50/70 text-rose-950",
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
      className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
    >
      {/* Left 7 columns: clean range tracks directly on the slate band */}
      <div className="lg:col-span-7">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal-700">
          What Canadians are actually getting
        </p>
        <h2 id="getting-heading" className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
          Published specials vs. borrower-reported medians
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Last 30 days · aggregates {communityRates.attribution}.{" "}
          <a href="/real-mortgage-rates/" className="font-medium text-teal-700 hover:underline">
            Explore full dataset →
          </a>
        </p>

        <div className="mt-7 space-y-7">
          {bars.map((bar) => {
            const gap = big5GapLabel(bar.gap);
            return (
              <article key={bar.rateType} aria-label={`${bar.title} range`}>
                <div className="mb-2 flex items-baseline justify-between gap-3">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h3 className="text-base font-bold tracking-tight text-slate-900">{bar.title}</h3>
                    {bar.reported ? (
                      <span className="text-sm text-slate-600">
                        Median{" "}
                        <strong className="text-base font-extrabold tabular-nums text-teal-800">
                          {bar.reported.label}
                        </strong>{" "}
                        <span className="text-xs text-slate-500">
                          (n={bar.reported.n}
                          {bar.reported.smallSample ? ", small sample" : ""})
                        </span>
                      </span>
                    ) : null}
                  </div>
                  {gap ? <p className="text-right text-xs font-semibold text-emerald-700">{gap}</p> : null}
                </div>

                <div className="relative py-1">
                  <div className="h-2 rounded-full bg-gradient-to-r from-emerald-400 via-slate-300 to-rose-300" />
                  {bar.markerPercent != null ? (
                    <div
                      className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-teal-700 shadow-sm ring-2 ring-teal-700/25"
                      style={{ left: `${bar.markerPercent}%` }}
                      title={`${bar.reported?.label ?? ""} borrower-reported median`}
                    />
                  ) : null}
                </div>

                <div className="mt-2 flex justify-between gap-4 text-xs text-slate-500">
                  <div>
                    <strong className="font-bold tabular-nums text-slate-900">
                      {bar.lowestLabel ?? "—"}
                    </strong>{" "}
                    lowest published
                  </div>
                  <div className="text-right">
                    <strong className="font-bold tabular-nums text-slate-900">
                      {bar.big5Label ?? "—"}
                    </strong>{" "}
                    Big Five posted
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Right 5 columns: elevated focal-point Renewal Offer Grader card */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
          Renewal check
        </p>
        <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
          Instant Renewal Offer Check
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Enter your bank&apos;s quoted 5-year rate to see if it beats what Canadians actually signed this month.
        </p>

        <form onSubmit={handleGradeSubmit} className="mt-5 space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="inline-offer-type" className="mb-1 block text-xs font-medium text-slate-600">
                Rate type
              </label>
              <select
                id="inline-offer-type"
                aria-label="Offer rate type"
                value={offerType}
                onChange={(event) => setOfferType(event.target.value as "fixed" | "variable")}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none"
              >
                <option value="fixed">5-Yr Fixed</option>
                <option value="variable">5-Yr Variable</option>
              </select>
            </div>
            <div>
              <label htmlFor="inline-offer-rate" className="mb-1 block text-xs font-medium text-slate-600">
                Quoted rate
              </label>
              <div className="relative">
                <input
                  id="inline-offer-rate"
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="1.5"
                  max="12"
                  placeholder="4.69"
                  value={offerInput}
                  onChange={(event) => setOfferInput(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-7 text-sm font-semibold tabular-nums text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
                />
                <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                  %
                </span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            Grade my offer
          </button>
        </form>

        {gradeResult ? (
          <div
            className={`mt-4 rounded-xl border p-3.5 ${GRADE_BADGE_STYLES[gradeResult.tone]}`}
            role="status"
          >
            <div className="flex items-start gap-3">
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold ${GRADE_PILL_STYLES[gradeResult.tone]}`}
              >
                {gradeResult.grade}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-snug">{gradeResult.headline}</p>
                <p className="mt-1 text-xs opacity-90">{gradeResult.detail}</p>
              </div>
            </div>
            <a
              href={gradeResult.checkerHref}
              onClick={onRenewalClick}
              className="mt-3 inline-flex text-xs font-semibold text-slate-900 underline hover:text-teal-800"
            >
              Get full breakdown &amp; shareable grade card →
            </a>
          </div>
        ) : (
          <p className="mt-4 text-xs text-slate-500">
            Want to include your bank, term, and insured status?{" "}
            <a
              href="/tools/renewal-offer-checker/"
              onClick={onRenewalClick}
              className="font-semibold text-teal-700 hover:underline"
            >
              Open full Renewal Offer Checker →
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
