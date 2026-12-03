import BankGapChart, { type BankGapRow } from "@/components/community/BankGapChart";
import DumbbellChart from "@/components/community/DumbbellChart";
import { communityRates, formatRate, lenderName, productLabel, roundToNickel } from "@/lib/communityRates";
import {
  PUBLIC_CELL_MIN_N,
  decemberBankGaps,
  decemberBanksWithoutPosted,
  decemberChartProducts,
} from "@/lib/december2026Report";

const BANK_CAPTION = `November 2026. The navy dot is that bank's posted rate, the median of its daily advertised uninsured rate from November 1 through November 30, skipping November 5–7 when the rate file has no snapshot. The teal dot is the median rate ${communityRates.attribution} from that bank. All insured statuses are combined. Prime was 4.70% all month. Rows are shown only when N is at least ${PUBLIC_CELL_MIN_N}.`;

export default function DecemberReportCharts() {
  const rows: BankGapRow[] = decemberBankGaps().map((row) => ({
    lenderSlug: row.slug,
    product: {
      termMonths: row.termMonths,
      rateType: row.rateType,
      n: row.n,
      reportedMedian: row.reportedMedian,
      postedRate: row.postedRate,
      spreadVsPosted: roundToNickel((row.postedRate as number) - row.reportedMedian),
      rates: [],
    },
  }));
  const missing = decemberBanksWithoutPosted();

  return (
    <>
      <h2 className="text-xl font-semibold text-slate-900">Reported rates versus posted rates</h2>
      <p className="text-sm text-slate-600">
        November 1–30, 2026. Posted benchmarks are medians of the daily snapshots from November 1–4 and
        November 8–30. Each row prints N. Cells with N under {PUBLIC_CELL_MIN_N} are omitted.
      </p>
      <DumbbellChart products={decemberChartProducts()} />
      <h2 className="text-xl font-semibold text-slate-900">By big bank</h2>
      <BankGapChart rows={rows} caption={BANK_CAPTION} />
      {missing.length > 0 ? (
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
          {missing.map((row) => (
            <li key={`${row.slug}-${row.termMonths}-${row.rateType}`}>
              {lenderName(row.slug)} {productLabel({ termMonths: row.termMonths, rateType: row.rateType })}: reported
              median {formatRate(row.reportedMedian)} (N = {row.n}). No posted rate in the November snapshots, so the gap
              is left off the chart.
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
