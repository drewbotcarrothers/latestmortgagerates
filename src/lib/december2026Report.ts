import snapshotData from "../data/below-the-line-november-2026.json";
import {
  communityRates,
  formatAsOf,
  formatRate,
  formatSpread,
  lenderName,
  productLabel,
  roundToNickel,
  type ProductCell,
  type RateType,
} from "./communityRates";

const CHART_MARKER = "<!--DECEMBER_2026_REPORT_CHARTS-->";

export const DECEMBER_2026_SLUG = "below-the-line-mortgage-rate-report-december-2026";
export const DECEMBER_DATA_AS_OF = "2026-11-30";
export const DECEMBER_BORROWER_FROM = "2026-11-01";
export const DECEMBER_POSTED_FROM = "2026-11-01";
export const DECEMBER_TEMPORAL_COVERAGE = `${DECEMBER_BORROWER_FROM}/${DECEMBER_DATA_AS_OF}`;
export const DECEMBER_CHART_MARKER = CHART_MARKER;
export const PUBLIC_CELL_MIN_N = 10;

/**
 * October edition, already rounded, for the month-over-month comparison.
 * Source: the November 2026 report's October snapshot.
 */
export const OCTOBER_EDITION_HEADLINES = {
  fixed: { median: 4.35, n: 96 },
  variable: { median: 3.6, n: 212, primeDiscount: 0.9 },
  threeYearFixed: { median: 4.35, n: 155 },
};

/**
 * Advertised-rate changes (the rate field) on 3- and 5-year products in
 * data/rate-changes.json for November 2026. A test recomputes these from that file.
 */
export const NOVEMBER_2026_RATE_CHANGES = {
  total: 80,
  increases: 47,
  decreases: 33,
  lenders: 18,
  products: [
    { termMonths: 60, rateType: "fixed" as const, label: "5-year fixed", increases: 17, decreases: 19 },
    { termMonths: 36, rateType: "fixed" as const, label: "3-year fixed", increases: 12, decreases: 8 },
    { termMonths: 60, rateType: "variable" as const, label: "5-year variable", increases: 17, decreases: 5 },
    { termMonths: 36, rateType: "variable" as const, label: "3-year variable", increases: 1, decreases: 1 },
  ],
};

interface RawCell {
  term: number;
  type: RateType;
  insured: "all" | "insured" | "uninsured";
  n: number;
  median?: number;
  p25?: number;
  big5PostedMedian?: number | null;
  lowestPosted?: number | null;
  lowestLenderMostOften?: string | null;
  belowBig5?: number | null;
  vsLowest?: number | null;
  shareBelowBig5?: number | null;
  pd?: number | null;
  publish?: boolean;
}

interface RawBank {
  slug: string;
  term: number;
  type: RateType;
  n: number;
  median: number | null;
  posted: number | null;
}

interface SnapshotFile {
  usableRecords: number;
  postedSnapshots: number;
  asOf: string;
  cells: RawCell[];
  big5Lenders: RawBank[];
}

const snapshot = snapshotData as SnapshotFile;

export interface DecemberCell {
  termMonths: number;
  rateType: RateType;
  insured: "all" | "insured" | "uninsured";
  n: number;
  median: number;
  p25: number;
  lowestPosted: number | null;
  lowestPostedLender: string | null;
  big5PostedMedian: number | null;
  spreadVsBig5Median: number | null;
  spreadVsLowestPosted: number | null;
  shareBelowBig5: number | null;
  medianPrimeDiscount: number | null;
}

export interface DecemberBankGap {
  slug: string;
  termMonths: number;
  rateType: RateType;
  n: number;
  reportedMedian: number;
  postedRate: number | null;
}

const INSURED_ORDER: Record<DecemberCell["insured"], number> = {
  all: 0,
  uninsured: 1,
  insured: 2,
};

const BANK_ORDER = ["td", "rbc", "cibc", "bmo", "scotiabank"];

function compareCells(a: DecemberCell, b: DecemberCell): number {
  if (a.termMonths !== b.termMonths) return b.termMonths - a.termMonths;
  if (a.rateType !== b.rateType) return a.rateType === "fixed" ? -1 : 1;
  return INSURED_ORDER[a.insured] - INSURED_ORDER[b.insured];
}

export function decemberCells(): DecemberCell[] {
  return snapshot.cells
    .filter((cell) => cell.publish === true && cell.n >= PUBLIC_CELL_MIN_N && cell.median != null && cell.p25 != null)
    .map((cell) => ({
      termMonths: cell.term,
      rateType: cell.type,
      insured: cell.insured,
      n: cell.n,
      median: cell.median as number,
      p25: cell.p25 as number,
      lowestPosted: cell.lowestPosted ?? null,
      lowestPostedLender: cell.lowestLenderMostOften ?? null,
      big5PostedMedian: cell.big5PostedMedian ?? null,
      spreadVsBig5Median: cell.belowBig5 ?? null,
      spreadVsLowestPosted: cell.vsLowest ?? null,
      shareBelowBig5: cell.shareBelowBig5 ?? null,
      medianPrimeDiscount: cell.type === "variable" && cell.insured === "all" ? (cell.pd ?? null) : null,
    }))
    .sort(compareCells);
}

export function decemberCell(termMonths: number, rateType: RateType, insured: DecemberCell["insured"]): DecemberCell {
  const cell = decemberCells().find(
    (row) => row.termMonths === termMonths && row.rateType === rateType && row.insured === insured,
  );
  if (!cell) throw new Error(`Missing November cell ${termMonths} ${rateType} ${insured}`);
  return cell;
}

export function decemberChartProducts(): ProductCell[] {
  return decemberCells().map((cell) => ({
    termMonths: cell.termMonths,
    rateType: cell.rateType,
    insured: cell.insured,
    n: cell.n,
    median: cell.median,
    min: cell.median,
    p25: cell.p25,
    medianPrimeDiscount: cell.medianPrimeDiscount,
    lowestPosted: cell.lowestPosted,
    lowestPostedLender: cell.lowestPostedLender,
    big5PostedMedian: cell.big5PostedMedian,
    big5PostedMin: null,
    spreadVsLowestPosted: cell.spreadVsLowestPosted,
    spreadVsBig5Median: cell.spreadVsBig5Median,
  }));
}

function compareBanks(a: DecemberBankGap, b: DecemberBankGap): number {
  const bank = BANK_ORDER.indexOf(a.slug) - BANK_ORDER.indexOf(b.slug);
  if (bank !== 0) return bank;
  if (a.termMonths !== b.termMonths) return b.termMonths - a.termMonths;
  return a.rateType === b.rateType ? 0 : a.rateType === "fixed" ? -1 : 1;
}

export function decemberBankRows(): DecemberBankGap[] {
  return snapshot.big5Lenders
    .filter((row) => row.n >= PUBLIC_CELL_MIN_N && row.median != null)
    .map((row) => ({
      slug: row.slug,
      termMonths: row.term,
      rateType: row.type,
      n: row.n,
      reportedMedian: row.median as number,
      postedRate: row.posted,
    }))
    .sort(compareBanks);
}

export function decemberBankGaps(): DecemberBankGap[] {
  return decemberBankRows().filter((row) => row.postedRate != null);
}

export function decemberBanksWithoutPosted(): DecemberBankGap[] {
  return decemberBankRows().filter((row) => row.postedRate == null);
}

export function datasetFieldsForDecemberReport(slug: string): { dateModified?: string; temporalCoverage?: string } {
  if (slug !== DECEMBER_2026_SLUG) return {};
  return {
    dateModified: DECEMBER_DATA_AS_OF,
    temporalCoverage: DECEMBER_TEMPORAL_COVERAGE,
  };
}

function formatShare(value: number | null): string {
  if (value == null) return "—";
  return `${Math.round(value * 100)}%`;
}

function primePhrase(value: number): string {
  return `prime minus ${value.toFixed(2)}`;
}

function pointsBelow(value: number): string {
  return `${value.toFixed(2)} percentage points below`;
}

function cellBy(termMonths: number, rateType: RateType, insured: DecemberCell["insured"]): DecemberCell {
  return decemberCell(termMonths, rateType, insured);
}

function summarySentences(): string {
  const fixed = cellBy(60, "fixed", "all");
  const variable = cellBy(60, "variable", "all");
  const three = cellBy(36, "fixed", "all");
  const versusLow =
    fixed.spreadVsLowestPosted === 0
      ? `level with the lowest posted rate of ${formatRate(fixed.lowestPosted)}`
      : `${formatSpread(fixed.spreadVsLowestPosted)} the lowest posted rate of ${formatRate(fixed.lowestPosted)}`;
  const discount = variable.medianPrimeDiscount;
  if (discount == null || fixed.spreadVsBig5Median == null || three.spreadVsBig5Median == null) {
    throw new Error("November headline cell is missing a spread or prime discount");
  }
  return `In November 2026, the median 5-year fixed rate ${communityRates.attribution} was ${formatRate(fixed.median)} (N = ${fixed.n}), ${pointsBelow(fixed.spreadVsBig5Median)} the Big-5 posted median of ${formatRate(fixed.big5PostedMedian)} and ${versusLow}. The median 5-year variable rate was ${formatRate(variable.median)} (N = ${variable.n}), at a median discount of ${primePhrase(discount)} (N = ${variable.n}), and the median 3-year fixed rate was ${formatRate(three.median)} (N = ${three.n}), ${pointsBelow(three.spreadVsBig5Median)} the Big-5 posted median of ${formatRate(three.big5PostedMedian)} (N = ${three.n}).`;
}

function bullet(cell: DecemberCell): string {
  const big5 =
    cell.big5PostedMedian == null || cell.spreadVsBig5Median == null
      ? "The Big-5 posted comparison is omitted for this cell."
      : `${formatSpread(cell.spreadVsBig5Median)} the Big-5 posted median of ${formatRate(cell.big5PostedMedian)} (${formatShare(cell.shareBelowBig5)} of reports are below that median, N = ${cell.n}).`;
  const low =
    cell.lowestPosted == null
      ? ""
      : ` Lowest posted ${formatRate(cell.lowestPosted)} (${lenderName(cell.lowestPostedLender)}). The reported median is ${formatSpread(cell.spreadVsLowestPosted)} that lowest posted rate.`;
  const discount =
    cell.medianPrimeDiscount == null
      ? ""
      : ` Median prime discount: ${primePhrase(cell.medianPrimeDiscount)} (N = ${cell.n}).`;
  return `${productLabel(cell)}: reported median ${formatRate(cell.median)} (N = ${cell.n}). 25th percentile ${formatRate(cell.p25)} (N = ${cell.n}). ${big5}${low}${discount}`;
}

function tableCell(value: string, strong = false): string {
  const className = strong
    ? "p-3 border-t border-slate-200 font-semibold"
    : "p-3 border-t border-slate-200";
  return `<td class="${className}">${value}</td>`;
}

function productTable(): string {
  const rows = decemberCells()
    .map((cell, index) => {
      const shade = index % 2 === 1 ? ' class="bg-slate-50"' : "";
      const discount = cell.medianPrimeDiscount == null ? "—" : primePhrase(cell.medianPrimeDiscount);
      const lowest =
        cell.lowestPosted == null
          ? "—"
          : `${formatRate(cell.lowestPosted)} (${lenderName(cell.lowestPostedLender)})`;
      return `<tr${shade}>
        ${tableCell(productLabel(cell), true)}
        ${tableCell(`N = ${cell.n}`)}
        ${tableCell(formatRate(cell.median))}
        ${tableCell(formatRate(cell.p25))}
        ${tableCell(lowest)}
        ${tableCell(formatRate(cell.big5PostedMedian))}
        ${tableCell(formatSpread(cell.spreadVsBig5Median))}
        ${tableCell(formatSpread(cell.spreadVsLowestPosted))}
        ${tableCell(formatShare(cell.shareBelowBig5))}
        ${tableCell(discount)}
      </tr>`;
    })
    .join("\n");
  return `<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <caption class="text-left text-sm text-slate-600 mb-3">Published cells for November 1–30, 2026. A cell is shown only when N is at least ${PUBLIC_CELL_MIN_N}. Rates are rounded to the nearest 0.05. Data as of ${formatAsOf(DECEMBER_DATA_AS_OF)}.</caption>
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Product</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">N</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Reported median</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">25th percentile</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lowest posted</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Big-5 posted median</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Vs Big-5</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Vs lowest posted</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Share below Big-5</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Prime discount</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
</div>`;
}

function bankTable(): string {
  const rows = decemberBankGaps()
    .map((row, index) => {
      const shade = index % 2 === 1 ? ' class="bg-slate-50"' : "";
      const posted = row.postedRate as number;
      const spread = roundToNickel(posted - row.reportedMedian);
      const label = `${lenderName(row.slug)} · ${productLabel({ termMonths: row.termMonths, rateType: row.rateType })}`;
      return `<tr${shade}>
        ${tableCell(label, true)}
        ${tableCell(`N = ${row.n}`)}
        ${tableCell(formatRate(row.reportedMedian))}
        ${tableCell(formatRate(posted))}
        ${tableCell(formatSpread(spread))}
      </tr>`;
    })
    .join("\n");
  return `<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <caption class="text-left text-sm text-slate-600 mb-3">Big-5 products with N at least ${PUBLIC_CELL_MIN_N} and a posted rate in the November snapshots. All insured statuses are combined. Posted is the median of that bank's daily advertised uninsured rate.</caption>
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Bank and product</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">N</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Reported median</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Bank posted</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Vs posted</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
</div>`;
}

function rateChangeTable(): string {
  const tally = NOVEMBER_2026_RATE_CHANGES;
  const rows = tally.products
    .map((row, index) => {
      const shade = index % 2 === 1 ? ' class="bg-slate-50"' : "";
      const changes = row.increases + row.decreases;
      return `<tr${shade}>
        ${tableCell(row.label, true)}
        ${tableCell(`N = ${changes}`)}
        ${tableCell(String(row.increases))}
        ${tableCell(String(row.decreases))}
      </tr>`;
    })
    .join("\n");
  return `<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <caption class="text-left text-sm text-slate-600 mb-3">Advertised-rate changes on 3- and 5-year products in the <a href="/rate-changes/" class="text-teal-600 hover:underline font-medium">mortgage rate-change tracker</a>, November 1–30, 2026. N in this table is the number of advertised-rate changes, which is separate from the borrower-report N above.</caption>
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Product</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Changes</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Increases</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Decreases</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
      <tr>
        ${tableCell("3- and 5-year total", true)}
        ${tableCell(`N = ${tally.total}`)}
        ${tableCell(String(tally.increases))}
        ${tableCell(String(tally.decreases))}
      </tr>
    </tbody>
  </table>
</div>`;
}

function missingPostedSentence(): string {
  return decemberBanksWithoutPosted()
    .map((row) => {
      const label = `${lenderName(row.slug)} ${productLabel({ termMonths: row.termMonths, rateType: row.rateType })}`;
      return `${label} has a reported median of ${formatRate(row.reportedMedian)} (N = ${row.n}). The November snapshots have no posted rate for that product, so the gap stays off the chart and the table.`;
    })
    .join(" ");
}

function monthOverMonth(): string {
  const prior = OCTOBER_EDITION_HEADLINES;
  const fixed = cellBy(60, "fixed", "all");
  const variable = cellBy(60, "variable", "all");
  const three = cellBy(36, "fixed", "all");
  const fixedMove = roundToNickel(roundToNickel(fixed.median) - prior.fixed.median);
  const variableMove = roundToNickel(roundToNickel(variable.median) - prior.variable.median);
  const threeMove = roundToNickel(roundToNickel(three.median) - prior.threeYearFixed.median);
  return `Compared with the October edition, the published 5-year fixed median rose from ${formatRate(prior.fixed.median)} (N = ${prior.fixed.n}) to ${formatRate(fixed.median)} (N = ${fixed.n}), a move of ${fixedMove.toFixed(2)} percentage points. The 5-year variable median rose from ${formatRate(prior.variable.median)} (N = ${prior.variable.n}) to ${formatRate(variable.median)} (N = ${variable.n}), a move of ${variableMove.toFixed(2)} percentage points, and the median prime discount narrowed from ${primePhrase(prior.variable.primeDiscount)} (N = ${prior.variable.n}) to ${primePhrase(variable.medianPrimeDiscount ?? 0)} (N = ${variable.n}). The 3-year fixed median rose from ${formatRate(prior.threeYearFixed.median)} (N = ${prior.threeYearFixed.n}) to ${formatRate(three.median)} (N = ${three.n}), a move of ${threeMove.toFixed(2)} percentage points.`;
}

export function december2026Report() {
  const variable = cellBy(60, "variable", "all");
  const summary = summarySentences();
  const asOf = formatAsOf(DECEMBER_DATA_AS_OF);
  const headlines = decemberCells().filter((cell) => cell.insured === "all");
  const tally = NOVEMBER_2026_RATE_CHANGES;
  const variableGap =
    variable.spreadVsBig5Median == null
      ? ""
      : ` The gap versus the Big-5 posted median of ${formatRate(variable.big5PostedMedian)} is ${pointsBelow(variable.spreadVsBig5Median)} (N = ${variable.n}), and ${formatShare(variable.shareBelowBig5)} of those reports sit below that posted median (N = ${variable.n}).`;

  const title = "Below-the-Line Mortgage Rate Report: December 2026";
  const excerpt = summary;
  const content = `<p class="mb-4">${summary}</p>

<p class="mb-4">Posted mortgage rates and the rates people actually receive are not the same number. This December edition compares rates ${communityRates.attribution} for November 1–30, 2026 with posted rates from ${snapshot.postedSnapshots} daily snapshots dated November 1–4 and November 8–30. The rate file has no snapshot for November 5, 6, or 7, so those three days are not in the posted medians. The month contains ${snapshot.usableRecords} usable reports. The figures below are read from that month's file. They are self-reported, unverified, and not a mortgage offer. Data as of ${asOf}.</p>

<p class="mb-4">${monthOverMonth()}</p>

<p class="mb-4">Prime was ${formatRate(4.7)} on every November snapshot. It had already moved from ${formatRate(4.45)} to ${formatRate(4.7)} on October 29, before this window. See the <a href="/prime-rate/" class="text-teal-600 hover:underline font-medium">prime rate</a> page.${variableGap} The median prime discount is the comparison that stays on one scale: ${primePhrase(variable.medianPrimeDiscount ?? 0)} for 5-year variable (N = ${variable.n}).</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">What the medians say</h2>

<ul class="list-disc pl-5 space-y-2 mb-6">
${headlines.map((cell) => `<li>${bullet(cell)}</li>`).join("\n")}
</ul>

<p class="mb-4">Uninsured (20%+ down) and Insured (under 20% down) are the two groups. Uninsured mortgages are for buyers putting 20% or more down (or refinancing); insured mortgages have under 20% down and require mortgage default insurance. The table writes the insured group as Insured (&lt;20% down). Lowest posted is the median of each day's lowest advertised rate, and the lender named beside it is the one that held that daily low most often. The Big-5 figure is the median of each day's Big-5 median. For the combined and Uninsured (20%+ down) rows, that median uses each bank's uninsured advertised rate. The insured row uses the insured shelf. Both run across the ${snapshot.postedSnapshots} snapshots from November 1 to November 30, skipping November 5–7. Prime discount is the median discount on every report for that term, so the table shows it on the all-statuses variable row. Insured and uninsured splits are published only when N is at least ${PUBLIC_CELL_MIN_N}.</p>

${productTable()}

${CHART_MARKER}

<p class="mb-4">The bank chart uses the same November snapshots. These rows are Big-5 products with N at least ${PUBLIC_CELL_MIN_N}. The posted rate is the median of that bank's own daily advertised uninsured rate. Prime was ${formatRate(4.7)} all month, so a variable gap is on the same scale as the prime discount above. ${missingPostedSentence()}</p>

${bankTable()}

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Posted rates in November</h2>

<p class="mb-4">The <a href="/rate-changes/" class="text-teal-600 hover:underline font-medium">mortgage rate-change tracker</a> records published rate moves between snapshots of the rate file. In November it logged ${tally.total} advertised-rate changes on 3- and 5-year fixed and variable products: ${tally.increases} increases and ${tally.decreases} decreases, across ${tally.lenders} lenders. Prime stayed at ${formatRate(4.7)}. See the <a href="/prime-rate/" class="text-teal-600 hover:underline font-medium">prime rate</a> page.</p>

${rateChangeTable()}

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">How to use this</h2>

<p class="mb-4">If a renewal letter is above the reported median for your term, that is a reason to ask for a better number, not a guarantee you will get the median. Insured status is often missing from the reports, so compare like with like when you can. Cells are published only when N is at least ${PUBLIC_CELL_MIN_N}. Rates on the charts are rounded to the nearest 0.05. ${communityRates.disclaimer}</p>

<p class="mb-4">The current table, distribution, and weekly series live on the <a href="/real-mortgage-rates/" class="text-teal-600 hover:underline font-medium">real mortgage rates</a> page. That page reads the file in use today. This post is the November snapshot. The previous write-up is the <a href="/blog/below-the-line-mortgage-rate-report-november-2026/" class="text-teal-600 hover:underline font-medium">November 2026 rate report</a>, which covers October 2026. To place one offer on the current distribution, use the <a href="/tools/renewal-offer-checker/" class="text-teal-600 hover:underline font-medium">renewal offer checker</a>. For the conversation with your bank, read <a href="/guides/negotiate-mortgage-rate/" class="text-teal-600 hover:underline font-medium">how much below posted people negotiate</a>. Bank-level gaps for <a href="/lenders/td/" class="text-teal-600 hover:underline">TD</a>, <a href="/lenders/rbc/" class="text-teal-600 hover:underline">RBC</a>, <a href="/lenders/cibc/" class="text-teal-600 hover:underline">CIBC</a>, <a href="/lenders/bmo/" class="text-teal-600 hover:underline">BMO</a>, and <a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a> are on each lender page when the sample is large enough.</p>

<p class="mb-4">Posted rates move with the snapshot. The rules for collection, medians, the prime assumption, and the N threshold are on the <a href="/methodology/" class="text-teal-600 hover:underline font-medium">methodology</a> page.</p>`;

  return {
    slug: DECEMBER_2026_SLUG,
    title,
    excerpt,
    content,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-12-03",
    updatedDate: DECEMBER_DATA_AS_OF,
    category: "rates" as const,
    tags: ["real mortgage rates", "below posted", "renewal", "rate report", "December 2026"],
    readTime: 8,
    featured: true,
    image: "/logo.png",
    chartMarker: CHART_MARKER,
  };
}
