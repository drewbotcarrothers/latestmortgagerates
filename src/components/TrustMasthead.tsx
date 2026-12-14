import { EDITORIAL_MASTHEAD_STATS, LICENSED_REVIEWER } from "@/lib/editorialStandards";

export default function TrustMasthead({ className = "" }: { className?: string }) {
  return (
    <section
      aria-label="Editorial verification standards"
      className={`rounded-xl border border-teal-200 bg-gradient-to-br from-white to-teal-50/50 p-6 shadow-sm ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Editorial Independence &amp; Data Verification
          </p>
          <h2 className="text-lg font-bold text-slate-900 mt-0.5">
            How LatestMortgageRates.ca Verifies Every Rate &amp; Rule
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <a
            href="/editorial-policy/"
            className="rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-teal-700 hover:border-teal-400 transition"
          >
            Editorial Policy →
          </a>
          <a
            href="/methodology/"
            className="rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-teal-700 hover:border-teal-400 transition"
          >
            Rate Methodology →
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {EDITORIAL_MASTHEAD_STATS.map((item) => (
          <div
            key={item.label}
            className="rounded-lg bg-white border border-slate-200/80 p-3.5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              {item.label}
            </p>
            <p className="text-base font-bold text-slate-900 mt-0.5">{item.value}</p>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>

      {LICENSED_REVIEWER && (
        <p className="mt-4 text-xs text-slate-700 border-t border-teal-200/70 pt-3">
          Technical mortgage review by{" "}
          <a
            href={LICENSED_REVIEWER.profileUrl}
            className="font-semibold text-teal-700 hover:underline"
          >
            {LICENSED_REVIEWER.name}
          </a>
          , {LICENSED_REVIEWER.credential} ({LICENSED_REVIEWER.province} License #{LICENSED_REVIEWER.licenseNumber}).
        </p>
      )}
    </section>
  );
}
