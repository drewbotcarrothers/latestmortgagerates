export interface KeyTakeawayRow {
  metric: string;
  value: string;
  context: string;
}

interface KeyTakeawaysTableProps {
  heading?: string;
  asOfLabel: string;
  rows: KeyTakeawayRow[];
  className?: string;
}

/**
 * Clean semantic HTML summary table designed for rapid reader scanning and
 * accurate citation by search engines and AI answer engines (GEO).
 */
export default function KeyTakeawaysTable({
  heading = "Key Rate Takeaways",
  asOfLabel,
  rows,
  className = "",
}: KeyTakeawaysTableProps) {
  if (!rows.length) return null;

  return (
    <section
      aria-label={heading}
      className={`rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden ${className}`}
    >
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-slate-900">{heading}</h2>
        <span className="text-xs font-medium text-slate-500">As of {asOfLabel}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50/60 text-left text-xs uppercase tracking-wide text-slate-500 border-b border-slate-100">
            <tr>
              <th className="px-5 py-2.5 font-semibold">Benchmark</th>
              <th className="px-5 py-2.5 font-semibold">Current Figure</th>
              <th className="px-5 py-2.5 font-semibold">Source &amp; Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.metric}>
                <td className="px-5 py-3 font-medium text-slate-800">{row.metric}</td>
                <td className="px-5 py-3 font-bold text-teal-700 whitespace-nowrap">{row.value}</td>
                <td className="px-5 py-3 text-slate-600">{row.context}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
