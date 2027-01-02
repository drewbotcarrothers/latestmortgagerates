"use client";

import { useMemo, useState } from "react";
import { buildRenewalIcs, computeRenewalWindow } from "@/lib/renewalReminder";

const MONTHS = [
  { value: 1, label: "January" },
  { value: 2, label: "February" },
  { value: 3, label: "March" },
  { value: 4, label: "April" },
  { value: 5, label: "May" },
  { value: 6, label: "June" },
  { value: 7, label: "July" },
  { value: 8, label: "August" },
  { value: 9, label: "September" },
  { value: 10, label: "October" },
  { value: 11, label: "November" },
  { value: 12, label: "December" },
];

export default function RenewalAlertTrigger({
  className = "",
  variant = "dark",
  onDownload,
}: {
  className?: string;
  variant?: "dark" | "light";
  onDownload?: (meta: { renewalYear: number; renewalMonth: number; targetRate: string }) => void;
}) {
  const [month, setMonth] = useState(6);
  const [year, setYear] = useState(2027);
  const [targetRate, setTargetRate] = useState("4.25");
  const [downloaded, setDownloaded] = useState(false);

  const win = useMemo(() => computeRenewalWindow(year, month), [year, month]);

  const handleDownloadIcs = () => {
    const ics = buildRenewalIcs({
      renewalYear: year,
      renewalMonth1Based: month,
      targetRate,
    });
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mortgage-renewal-120day-reminder-${year}-${String(month).padStart(2, "0")}.ics`;
    link.click();
    URL.revokeObjectURL(url);
    onDownload?.({ renewalYear: year, renewalMonth: month, targetRate });
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  if (variant === "light") {
    return (
      <section className={`rounded-2xl border border-slate-200 bg-white p-6 ${className}`.trim()}>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal-700">
          Free calendar reminder
        </p>
        <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
          120-Day Renewal Rate-Hold Alert
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Pick your renewal month to find the exact day you can lock a competing 120-day rate hold — and save a free calendar alert (.ics).
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="rem-month-light" className="mb-1 block text-xs font-medium text-slate-600">
              Renewal month
            </label>
            <select
              id="rem-month-light"
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
            >
              {MONTHS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rem-year-light" className="mb-1 block text-xs font-medium text-slate-600">
              Renewal year
            </label>
            <select
              id="rem-year-light"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
            >
              {[2027, 2028, 2029, 2030, 2031].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rem-target-light" className="mb-1 block text-xs font-medium text-slate-600">
              Target rate (%)
            </label>
            <input
              id="rem-target-light"
              inputMode="decimal"
              value={targetRate}
              onChange={(e) => setTargetRate(e.target.value)}
              placeholder="4.25"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-teal-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
              {win.windowAlreadyOpen ? "120-day window open now" : "120-day rate-hold date"}
            </p>
            <p className="text-base font-bold text-slate-900">{win.shopStartFormatted}</p>
            <p className="text-xs text-slate-500">
              {win.windowAlreadyOpen
                ? `Start locking competing holds for ${win.renewalFormatted}.`
                : `${win.daysUntilShopWindow} days away · before ${win.renewalFormatted} maturity`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadIcs}
            className="shrink-0 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            {downloaded ? "✓ Calendar File Saved (.ics)" : "Add 120-Day Alert (.ics)"}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`rounded-2xl border border-teal-200 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 p-6 text-white shadow-sm ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-teal-500/20 border border-teal-400/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-200">
            Free 120-Day Rate-Hold Trigger
          </span>
          <h2 className="text-xl font-bold mt-2">
            Never Miss Your 120-Day Mortgage Renewal Window
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Pick your renewal month to find the exact day you can lock a competing 120-day rate hold — and save a free calendar alert with direct links to live borrower-reported medians.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
        <div>
          <label htmlFor="rem-month" className="block text-xs font-semibold text-teal-200 mb-1">
            Renewal Month
          </label>
          <select
            id="rem-month"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
          >
            {MONTHS.map((m) => (
              <option key={m.value} value={m.value} className="text-slate-900">
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rem-year" className="block text-xs font-semibold text-teal-200 mb-1">
            Renewal Year
          </label>
          <select
            id="rem-year"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
          >
            {[2027, 2028, 2029, 2030, 2031].map((y) => (
              <option key={y} value={y} className="text-slate-900">
                {y}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rem-target" className="block text-xs font-semibold text-teal-200 mb-1">
            Target Rate to Watch (%)
          </label>
          <input
            id="rem-target"
            inputMode="decimal"
            value={targetRate}
            onChange={(e) => setTargetRate(e.target.value)}
            placeholder="4.25"
            className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white placeholder-slate-400 focus:border-teal-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-white/10 border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-teal-300 font-semibold">
            {win.windowAlreadyOpen ? "Your 120-Day Window Is Open Now" : "Your 120-Day Rate-Hold Date"}
          </p>
          <p className="text-xl font-bold text-white mt-0.5">{win.shopStartFormatted}</p>
          <p className="text-xs text-slate-300 mt-0.5">
            {win.windowAlreadyOpen
              ? `For a ${win.renewalFormatted} renewal, start locking competing rate holds today.`
              : `${win.daysUntilShopWindow} days away · 120 days before your ${win.renewalFormatted} maturity`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs px-4 py-2.5 transition"
          >
            {downloaded ? "✓ Calendar File Saved (.ics)" : "Add 120-Day Alert to Calendar"}
          </button>
          <a
            href="/#newsletter"
            className="rounded-lg border border-white/25 hover:bg-white/10 text-white font-semibold text-xs px-4 py-2.5 transition"
          >
            Get Monthly Rate Report
          </a>
        </div>
      </div>
    </section>
  );
}
