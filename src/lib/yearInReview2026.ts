import borrowerFile from "../data/borrower-reported-2026-aggregates.json";
import seriesFile from "../data/year-in-review-2026.json";
import { SITE_ORIGIN } from "./articleSchema";
import { multiSeriesChartSvg } from "./yearInReviewCharts";

export const YEAR_IN_REVIEW_SLUG = "2026-canadian-mortgage-rates-year-in-review";
export const YEAR_IN_REVIEW_DATE = "2026-12-28";
export const YEAR_IN_REVIEW_MODIFIED = "2026-12-28";
export const PUBLIC_CELL_MIN_N = 10;
export const ATTRIBUTION = "self-reported by Canadian borrowers online";

export const POSTED_FROM = seriesFile.coverage.postedScrapeFrom;
export const POSTED_TO = seriesFile.coverage.postedScrapeTo;
export const BORROWER_FROM = seriesFile.coverage.borrowerFrom;
export const BORROWER_TO = seriesFile.coverage.borrowerTo;
export const TEMPORAL_COVERAGE = `${POSTED_FROM}/${POSTED_TO}`;

interface MonthlyCell {
  month: string;
  term_months: number;
  rate_type: string;
  insured: string;
  n: number;
  median: number;
  p25: number;
  min: number;
  median_prime_discount: number | null;
}

interface FullPeriodCell {
  term_months: number;
  rate_type: string;
  n: number;
  median: number;
  min: number;
}

interface SpreadCell {
  as_of: string;
  term_months: number;
  rate_type: string;
  insured: string;
  n: number;
  btl_median: number;
  big5_posted_median: number;
  spread_vs_big5_median: number;
}

const borrower = borrowerFile as {
  coverage: { first_record: string; last_record: string; usable_records: number };
  monthly: MonthlyCell[];
  full_period: FullPeriodCell[];
  month_end_30d_spreads_vs_posted: SpreadCell[];
};

const series = seriesFile as typeof seriesFile;

export const BOC_2026_DECISIONS = [
  { date: "2026-01-28", action: "hold" as const, policy: 2.25, change: 0, primeAfter: 4.45 },
  { date: "2026-03-18", action: "hold" as const, policy: 2.25, change: 0, primeAfter: 4.45 },
  { date: "2026-04-29", action: "hold" as const, policy: 2.25, change: 0, primeAfter: 4.45 },
  { date: "2026-06-10", action: "hold" as const, policy: 2.25, change: 0, primeAfter: 4.45 },
  { date: "2026-07-15", action: "hold" as const, policy: 2.25, change: 0, primeAfter: 4.45 },
  { date: "2026-09-02", action: "hold" as const, policy: 2.25, change: 0, primeAfter: 4.45 },
  { date: "2026-10-28", action: "hike" as const, policy: 2.5, change: 0.25, primeAfter: 4.7 },
  { date: "2026-12-09", action: "hike" as const, policy: 2.75, change: 0.25, primeAfter: 4.95 },
];

export const BIGGEST_CUTS = [
  {
    date: "2026-10-05",
    lender: "Meridian Credit Union",
    product: "4-year fixed",
    insured: "Uninsured (20%+ down)",
    previous: 6.19,
    rate: 4.29,
    cut: 1.9,
  },
  {
    date: "2026-04-25",
    lender: "TD Bank",
    product: "3-year fixed",
    insured: "Uninsured (20%+ down)",
    previous: 6.05,
    rate: 4.79,
    cut: 1.26,
  },
  {
    date: "2026-04-25",
    lender: "TD Bank",
    product: "5-year fixed",
    insured: "Uninsured (20%+ down)",
    previous: 6.09,
    rate: 4.94,
    cut: 1.15,
  },
];

function pct(value: number): string {
  const text = Number.isInteger(value * 100) ? value.toFixed(2) : value.toFixed(3).replace(/0$/, "");
  return `${text}%`;
}

function pts(value: number): string {
  const abs = Math.abs(value);
  const text = Number.isInteger(abs * 100) ? abs.toFixed(2) : abs.toFixed(3);
  return `${text} percentage points`;
}

function monthName(month: string): string {
  const [year, mm] = month.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, mm - 1, 1)),
  );
}

function longDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function monthlyCell(month: string, termMonths: number, rateType: string, insured = "all"): MonthlyCell {
  const cell = borrower.monthly.find(
    (row) =>
      row.month === month &&
      row.term_months === termMonths &&
      row.rate_type === rateType &&
      row.insured === insured,
  );
  if (!cell || cell.n < PUBLIC_CELL_MIN_N) {
    throw new Error(`Missing published cell ${month} ${termMonths} ${rateType} ${insured}`);
  }
  return cell;
}

export function fullPeriodCell(termMonths: number, rateType: string): FullPeriodCell {
  const cell = borrower.full_period.find((row) => row.term_months === termMonths && row.rate_type === rateType);
  if (!cell || cell.n < PUBLIC_CELL_MIN_N) {
    throw new Error(`Missing full-period cell ${termMonths} ${rateType}`);
  }
  return cell;
}

function monthEndPosted(asOf: string) {
  const row = series.postedMonthEnd.find((item) => item.asOf === asOf);
  if (!row) throw new Error(`Missing posted month-end ${asOf}`);
  return row;
}

function attachedSpread(asOf: string, termMonths: number, rateType: string, insured: string): SpreadCell | null {
  return (
    borrower.month_end_30d_spreads_vs_posted.find(
      (row) =>
        row.as_of === asOf &&
        row.term_months === termMonths &&
        row.rate_type === rateType &&
        row.insured === insured &&
        row.n >= PUBLIC_CELL_MIN_N,
    ) ?? null
  );
}

export interface SpreadRow {
  month: string;
  asOf: string;
  fixedMedian: number | null;
  fixedN: number | null;
  fixedBig5: number | null;
  fixedSpread: number | null;
  variableMedian: number | null;
  variableN: number | null;
  variableBig5: number | null;
  variableSpread: number | null;
  variableBanks: number | null;
}

export function monthlySpreads(): SpreadRow[] {
  const months = [
    { month: "2026-08", asOf: "2026-08-31" },
    { month: "2026-09", asOf: "2026-09-30" },
    { month: "2026-10", asOf: "2026-10-31" },
    { month: "2026-11", asOf: "2026-11-30" },
    { month: "2026-12", asOf: "2026-12-28" },
  ];
  return months.map(({ month, asOf }) => {
    const fixed = monthlyCell(month, 60, "fixed", "all");
    const variable = monthlyCell(month, 60, "variable", "all");
    const posted = monthEndPosted(asOf);
    const attachedFixed = attachedSpread(asOf, 60, "fixed", "uninsured");
    const attachedVariable = attachedSpread(asOf, 60, "variable", "uninsured");
    const fixedBig5 = posted.big5Advertised5yFixedUninsured ?? attachedFixed?.big5_posted_median ?? null;
    const variableBig5 =
      attachedVariable?.big5_posted_median ??
      (posted.big5VariableBanks >= 4 ? posted.big5Advertised5yVariableUninsured : null);
    return {
      month,
      asOf,
      fixedMedian: fixed.median,
      fixedN: fixed.n,
      fixedBig5,
      fixedSpread: fixedBig5 == null ? null : Number((fixedBig5 - fixed.median).toFixed(3)),
      variableMedian: variable.median,
      variableN: variable.n,
      variableBig5,
      variableSpread: variableBig5 == null ? null : Number((variableBig5 - variable.median).toFixed(3)),
      variableBanks: posted.big5VariableBanks,
    };
  });
}

export function yearInReviewStats(): string[] {
  const augustFixed = monthlyCell("2026-08", 60, "fixed");
  const decemberFixed = monthlyCell("2026-12", 60, "fixed");
  const augustVariable = monthlyCell("2026-08", 60, "variable");
  const decemberVariable = monthlyCell("2026-12", 60, "variable");
  const spreads = monthlySpreads();
  const december = spreads.find((row) => row.month === "2026-12")!;
  const firstWeek = series.weekly[0];
  const lastWeek = series.weekly[series.weekly.length - 1];
  const firstGap = Number((firstWeek.lowest5yFixedInsured - firstWeek.lowest5yVariableInsured).toFixed(2));
  const lastGap = Number((lastWeek.lowest5yFixedInsured - lastWeek.lowest5yVariableInsured).toFixed(2));
  const firstBig5Gap = Number((firstWeek.big5Advertised5yFixedUninsured! - firstWeek.lowest5yFixedUninsured).toFixed(2));
  const lastBig5Gap = Number((lastWeek.big5Advertised5yFixedUninsured! - lastWeek.lowest5yFixedUninsured).toFixed(2));
  const fullFixed = fullPeriodCell(60, "fixed");
  const fullVariable = fullPeriodCell(60, "variable");
  const cut = BIGGEST_CUTS[0];
  const td = BIGGEST_CUTS[1];

  return [
    `The largest durable advertised-rate cut in the rate-change tracker was ${cut.cut.toFixed(2)} percentage points: ${cut.lender} cut its ${cut.product} ${cut.insured} rate from ${pct(cut.previous)} to ${pct(cut.rate)} on ${longDate(cut.date)}.`,
    `On ${longDate(td.date)}, ${td.lender} cut its ${td.product} ${td.insured} advertised rate by ${td.cut.toFixed(2)} percentage points, from ${pct(td.previous)} to ${pct(td.rate)}.`,
    `The lowest 5-year fixed rate on the weekly scrape was ${pct(3.59)} Insured (under 20% down) at Equitable Bank, first recorded on July 19, 2026 and still the weekly low through the September 13 snapshot.`,
    `The Bank of Canada held the overnight rate at 2.25% on January 28, March 18, April 29, June 10, July 15, and September 2, 2026, then raised it by 0.25 percentage points to 2.50% on October 28 and by another 0.25 to 2.75% on December 9; this site's big-bank prime moved from 4.45% to 4.70% and then to 4.95%.`,
    `In August 2026 the median 5-year fixed rate ${ATTRIBUTION} was ${pct(augustFixed.median)} (N = ${augustFixed.n}); in December 2026 it was ${pct(decemberFixed.median)} (N = ${decemberFixed.n}), ${pts(december.fixedSpread!)} below the Big-5 advertised median of ${pct(december.fixedBig5!)} on December 28.`,
    `In December 2026 the median 5-year variable rate ${ATTRIBUTION} was ${pct(decemberVariable.median)} (N = ${decemberVariable.n}), ${pts(december.variableSpread!)} below the Big-5 advertised median of ${pct(december.variableBig5!)} on December 28; in August the median was ${pct(augustVariable.median)} (N = ${augustVariable.n}).`,
    `On the March 1, 2026 weekly snapshot the lowest 5-year fixed Insured (under 20% down) was ${pct(firstWeek.lowest5yFixedInsured)} and the lowest 5-year variable Insured (under 20% down) was ${pct(firstWeek.lowest5yVariableInsured)}, a gap of ${firstGap.toFixed(2)} percentage points; on December 28 those lows were ${pct(lastWeek.lowest5yFixedInsured)} and ${pct(lastWeek.lowest5yVariableInsured)}, a gap of ${lastGap.toFixed(2)} percentage points.`,
    `On December 28, 2026 the Big-5 advertised median 5-year fixed Uninsured (20%+ down) was ${pct(lastWeek.big5Advertised5yFixedUninsured!)} and the lowest advertised rate was ${pct(lastWeek.lowest5yFixedUninsured)} at ${lastWeek.lowest5yFixedUninsuredLender}, a gap of ${lastBig5Gap.toFixed(2)} percentage points; on March 1 the same gap was ${firstBig5Gap.toFixed(2)} percentage points (${pct(firstWeek.big5Advertised5yFixedUninsured!)} versus ${pct(firstWeek.lowest5yFixedUninsured)} at ${firstWeek.lowest5yFixedUninsuredLender}).`,
    `The rate-change tracker logged ${series.rateChangeSummary.totalAdvertised.toLocaleString("en-CA")} advertised-rate changes from March 4 to December 23, 2026: ${series.rateChangeSummary.hikes} increases and ${series.rateChangeSummary.cuts} cuts, across ${series.rateChangeSummary.lenders} lenders.`,
    `Across August 4 to December 28, 2026, the median 5-year fixed rate ${ATTRIBUTION} was ${pct(fullFixed.median)} (N = ${fullFixed.n}) and the median 5-year variable rate was ${pct(fullVariable.median)} (N = ${fullVariable.n}).`,
  ];
}

function chartBlock(svg: string, caption: string): string {
  return `<figure class="mb-8">
  ${svg}
  <figcaption class="text-sm text-slate-600 mt-2">${caption}</figcaption>
</figure>`;
}

export function postedVsLowestChart(): string {
  const dates = [
    ...series.bocConventional5yPosted.map((row) => row.date),
    ...series.weekly.map((row) => row.snapshotDate),
  ];
  const unique = [...new Set(dates)].sort();
  return multiSeriesChartSvg({
    title: "Big-5 advertised 5-year fixed median versus lowest posted 5-year fixed, 2026",
    ariaLabel:
      "Line chart of the Big-5 advertised median 5-year fixed rate, the lowest 5-year fixed rate for Insured (under 20% down) and Uninsured (20%+ down), and the Bank of Canada conventional 5-year posted rate in 2026. Missing weeks are left blank.",
    series: [
      {
        label: "BoC conventional 5-year posted",
        color: "#64748b",
        points: unique.map((date) => ({
          date,
          value: series.bocConventional5yPosted.find((row) => row.date === date)?.rate ?? null,
        })),
      },
      {
        label: "Big-5 advertised median",
        color: "#1d4ed8",
        points: unique.map((date) => ({
          date,
          value: series.weekly.find((row) => row.snapshotDate === date)?.big5Advertised5yFixedUninsured ?? null,
        })),
      },
      {
        label: "Lowest, uninsured",
        color: "#0f766e",
        points: unique.map((date) => ({
          date,
          value: series.weekly.find((row) => row.snapshotDate === date)?.lowest5yFixedUninsured ?? null,
        })),
      },
      {
        label: "Lowest, insured",
        color: "#c2410c",
        points: unique.map((date) => ({
          date,
          value: series.weekly.find((row) => row.snapshotDate === date)?.lowest5yFixedInsured ?? null,
        })),
      },
    ],
  });
}

export function borrowerSpreadChart(): string {
  const rows = monthlySpreads();
  return multiSeriesChartSvg({
    title: "Borrower-reported median versus Big-5 advertised median, August to December 2026",
    ariaLabel:
      "Line chart of monthly median 5-year fixed and 5-year variable rates self-reported by Canadian borrowers online, next to the Big-5 advertised median, August through December 2026. August has no complete Big-5 fixed median.",
    series: [
      {
        label: "Big-5 5-year fixed",
        color: "#1d4ed8",
        points: rows.map((row) => ({ date: row.asOf, value: row.fixedBig5 })),
      },
      {
        label: "Reported 5-year fixed",
        color: "#0f766e",
        points: rows.map((row) => ({ date: row.asOf, value: row.fixedMedian })),
      },
      {
        label: "Big-5 5-year variable",
        color: "#7c3aed",
        points: rows.map((row) => ({ date: row.asOf, value: row.variableBig5 })),
      },
      {
        label: "Reported 5-year variable",
        color: "#c2410c",
        points: rows.map((row) => ({ date: row.asOf, value: row.variableMedian })),
      },
    ],
  });
}

export function policyPrimeChart(): string {
  const points = [
    { date: "2026-01-01", policy: 2.25, prime: 4.45 },
    { date: "2026-10-28", policy: 2.25, prime: 4.45 },
    { date: "2026-10-29", policy: 2.5, prime: 4.7 },
    { date: "2026-12-09", policy: 2.5, prime: 4.7 },
    { date: "2026-12-10", policy: 2.75, prime: 4.95 },
    { date: "2026-12-28", policy: 2.75, prime: 4.95 },
  ];
  return multiSeriesChartSvg({
    title: "Bank of Canada policy rate and big-bank prime in 2026",
    ariaLabel:
      "Step chart of the Bank of Canada overnight-rate target and this site's big-bank prime, policy plus 2.20, in 2026. The target stayed at 2.25 percent until October 29, rose to 2.50 percent, then to 2.75 percent on December 10.",
    series: [
      {
        label: "Policy rate",
        color: "#1d4ed8",
        step: true,
        points: points.map((row) => ({ date: row.date, value: row.policy })),
      },
      {
        label: "Big-bank prime",
        color: "#0f766e",
        step: true,
        points: points.map((row) => ({ date: row.date, value: row.prime })),
      },
    ],
  });
}

function spreadTable(): string {
  const rows = monthlySpreads()
    .map((row, index) => {
      const shade = index % 2 === 1 ? ' class="bg-slate-50"' : "";
      const fixedBig5 = row.fixedBig5 == null ? "not published (fewer than 5 banks)" : pct(row.fixedBig5);
      const variableBig5 =
        row.variableBig5 == null
          ? "not published"
          : `${pct(row.variableBig5)}${row.variableBanks != null && row.variableBanks < 5 ? " (4 banks)" : ""}`;
      const fixedSpread = row.fixedSpread == null ? "—" : `${row.fixedSpread.toFixed(2)} pts`;
      const variableSpread = row.variableSpread == null ? "—" : `${row.variableSpread.toFixed(2)} pts`;
      return `<tr${shade}>
        <td class="p-3 border-t border-slate-200 font-semibold">${monthName(row.month)}</td>
        <td class="p-3 border-t border-slate-200">${pct(row.fixedMedian!)} (N = ${row.fixedN})</td>
        <td class="p-3 border-t border-slate-200">${fixedBig5}</td>
        <td class="p-3 border-t border-slate-200">${fixedSpread}</td>
        <td class="p-3 border-t border-slate-200">${pct(row.variableMedian!)} (N = ${row.variableN})</td>
        <td class="p-3 border-t border-slate-200">${variableBig5}</td>
        <td class="p-3 border-t border-slate-200">${variableSpread}</td>
      </tr>`;
    })
    .join("\n");
  return `<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <caption class="text-left text-sm text-slate-600 mb-3">Monthly medians ${ATTRIBUTION}, all insured statuses, versus the month-end Big-5 advertised median. A borrower-reported cell is shown only when N is at least ${PUBLIC_CELL_MIN_N}. Spread is Big-5 minus the reported median. August has no complete Big-5 5-year fixed median in the scrape.</caption>
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Month</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Reported 5-year fixed</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Big-5 5-year fixed</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Fixed spread</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Reported 5-year variable</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Big-5 5-year variable</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Variable spread</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
</div>`;
}

function decisionTable(): string {
  const rows = BOC_2026_DECISIONS.map((row, index) => {
    const shade = index % 2 === 1 ? ' class="bg-slate-50"' : "";
    const action = row.action === "hold" ? "Hold" : `Hike ${row.change.toFixed(2)}`;
    return `<tr${shade}>
      <td class="p-3 border-t border-slate-200 font-semibold">${longDate(row.date)}</td>
      <td class="p-3 border-t border-slate-200">${action}</td>
      <td class="p-3 border-t border-slate-200">${pct(row.policy)}</td>
      <td class="p-3 border-t border-slate-200">${pct(row.primeAfter)}</td>
    </tr>`;
  }).join("\n");
  return `<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <caption class="text-left text-sm text-slate-600 mb-3">Bank of Canada fixed announcement dates in 2026, from the Bank's policy-rate page. A change takes effect the next day. Prime is this site's big-bank prime, policy plus 2.20. The Bank of Canada does not publish prime.</caption>
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Announcement</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Decision</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Policy rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Prime after the move</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
</div>`;
}

export function yearInReviewDatasetJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "2026 in Canadian mortgage rates",
    description: `Year-in-review of Canadian posted mortgage rates from ${POSTED_FROM} to ${POSTED_TO}, Bank of Canada policy decisions for 2026, and rates ${ATTRIBUTION} from ${BORROWER_FROM} to ${BORROWER_TO}. Aggregates only. Cells with N under ${PUBLIC_CELL_MIN_N} are omitted.`,
    url: `${SITE_ORIGIN}/blog/${YEAR_IN_REVIEW_SLUG}/`,
    temporalCoverage: TEMPORAL_COVERAGE,
    spatialCoverage: { "@type": "Place", name: "Canada" },
    dateModified: YEAR_IN_REVIEW_MODIFIED,
    creator: [
      { "@type": "Person", name: "Andrew", url: `${SITE_ORIGIN}/author/andrew/` },
      { "@type": "Organization", name: "Latest Mortgage Rates Canada", url: `${SITE_ORIGIN}/` },
    ],
    publisher: {
      "@type": "Organization",
      name: "Latest Mortgage Rates Canada",
      url: `${SITE_ORIGIN}/`,
    },
    license: `${SITE_ORIGIN}/terms/`,
    isAccessibleForFree: true,
    variableMeasured: [
      "lowest advertised 5-year fixed rate",
      "Big-5 advertised 5-year fixed median",
      "Bank of Canada overnight-rate target",
      "big-bank prime",
      "borrower-reported median mortgage rate",
      "sample size (N)",
    ],
    measurementTechnique: `${ATTRIBUTION}, plus a daily lender posted-rate scrape and Bank of Canada published series`,
    distribution: {
      "@type": "DataDownload",
      encodingFormat: "text/csv",
      contentUrl: `${SITE_ORIGIN}/data/mortgage-rate-history.csv`,
    },
  };
}

export function yearInReview2026Report() {
  const stats = yearInReviewStats();
  const title = "2026 in Canadian Mortgage Rates: Year in Review";
  const excerpt = stats[3];
  const content = `<p class="mb-4">This is the 2026 year-in-review for Canadian mortgage rates. Posted-rate scrape coverage in this repo runs from ${longDate(POSTED_FROM)} to ${longDate(POSTED_TO)}. Daily lowest-rate history runs from September 29 to December 28. The rate-change tracker runs from March 4 to December 23. Borrower-reported figures cover August–December 2026, from ${longDate(BORROWER_FROM)} to ${longDate(BORROWER_TO)}, because collection began in October with a backfill. January and February posted rates are not in the scrape; the Bank of Canada conventional 5-year posted series (V80691335) is used for that full-year context. Missing days and incomplete Big-5 weeks are left blank. Nothing is interpolated.</p>

<p class="mb-4">Rates ${ATTRIBUTION} are aggregates only. Every published borrower-reported figure shows its N. Cells with N under ${PUBLIC_CELL_MIN_N} are omitted. Those figures are self-reported, unverified, and not a mortgage offer.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Ten quotable stats</h2>

<ol class="list-decimal pl-5 space-y-2 mb-6">
${stats.map((stat) => `<li>${stat}</li>`).join("\n")}
</ol>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Posted 5-year fixed rates through the year</h2>

<p class="mb-4">The weekly scrape starts on March 1, 2026. The lowest 5-year fixed rate and the Big-5 advertised median are taken from the latest rate file in each week. A Big-5 advertised median is shown only when all five banks have a 5-year fixed Uninsured (20%+ down) rate in that file. From January 7 to December 23, the Bank of Canada conventional 5-year posted rate stayed at 6.09% until the week of October 7, then 6.19% through December 23. That series is the chartered-bank conventional posted rate, not the lowest advertised special.</p>

${chartBlock(
  postedVsLowestChart(),
  "Weekly lowest 5-year fixed rates from the lender scrape, March 1 to December 28, 2026, with the Big-5 advertised median when all five banks are present. The grey line is the Bank of Canada conventional 5-year posted series V80691335, January 7 to December 23, 2026. Gaps are weeks with no complete observation.",
)}

<p class="mb-4">Uninsured (20%+ down) and Insured (under 20% down) are the two posted groups. The weekly low for Insured (under 20% down) sat at 3.59% at Equitable Bank from the July 26 snapshot through the September 13 snapshot. A two-day scrape print of 3.30% at Royal Bank of Canada on April 25–26 is in the daily rate-file history and is not the weekly low used here, because it did not remain on the following snapshots. Download the weekly series from the <a href="/mortgage-rate-history/" class="text-teal-600 hover:underline font-medium">mortgage rate history</a> page and its <a href="/data/mortgage-rate-history.csv" class="text-teal-600 hover:underline font-medium">CSV</a>.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">What borrowers reported versus Big-5 advertised rates</h2>

<p class="mb-4">Borrower-reported coverage starts August 4, 2026. The monthly table uses all insured statuses. The Big-5 figure is the advertised median on the month-end rate file, the same comparison used on the monthly below-the-line reports. For 5-year variable, Scotia often has no row, so the variable Big-5 median is the median of the banks present and is marked when fewer than five banks are in the file. October, November, and December variable Big-5 figures also match the month-end 30-day spreads in the borrower-reported aggregate file.</p>

${spreadTable()}

${chartBlock(
  borrowerSpreadChart(),
  "Monthly median 5-year fixed and 5-year variable rates self-reported by Canadian borrowers online, August to December 2026, next to the Big-5 advertised median. Each reported point has N of at least 10. August has no complete Big-5 5-year fixed median.",
)}

<p class="mb-4">The live table is on the <a href="/real-mortgage-rates/" class="text-teal-600 hover:underline font-medium">real mortgage rates</a> page. The monthly write-ups are the <a href="/blog/below-the-line-mortgage-rate-report-october-2026/" class="text-teal-600 hover:underline font-medium">October</a>, <a href="/blog/below-the-line-mortgage-rate-report-november-2026/" class="text-teal-600 hover:underline font-medium">November</a>, and <a href="/blog/below-the-line-mortgage-rate-report-december-2026/" class="text-teal-600 hover:underline font-medium">December 2026</a> reports.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Bank of Canada decisions in 2026</h2>

<p class="mb-4">The Bank of Canada held the overnight-rate target at 2.25% at the first six fixed announcement dates of 2026, then raised it twice. The <a href="https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/" class="text-teal-600 hover:underline font-medium">Bank of Canada policy-rate page</a> lists those eight decisions. Series V39079 shows the target moving to 2.50% on October 29 and to 2.75% on December 10, the day after each announcement. This site's prime history shows 4.45% through October 30, 4.70% from October 31, and 4.95% from December 13, matching the daily scrape rather than the announcement morning. See the <a href="/prime-rate/" class="text-teal-600 hover:underline font-medium">prime rate</a> page.</p>

${decisionTable()}

${chartBlock(
  policyPrimeChart(),
  "Step chart of the Bank of Canada overnight-rate target and this site's big-bank prime in 2026. Prime is the policy rate plus 2.20. The October 28 and December 9 announcements take effect the next day.",
)}

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Largest advertised-rate cuts</h2>

<p class="mb-4">The <a href="/rate-changes/" class="text-teal-600 hover:underline font-medium">rate-change tracker</a> records advertised-rate moves between snapshots of the rate file. Cuts that printed once and reversed on the next scrape, including a Scotiabank 5-year fixed move from 6.09% to 4.69% on March 9 that was gone the same day, are left out of the headline list. The three largest cuts that remained on later snapshots are:</p>

<ul class="list-disc pl-5 space-y-2 mb-6">
${BIGGEST_CUTS.map(
  (cut) =>
    `<li>${cut.lender}, ${cut.product}, ${cut.insured}: ${pct(cut.previous)} to ${pct(cut.rate)} on ${longDate(cut.date)}, a cut of ${cut.cut.toFixed(2)} percentage points.</li>`,
).join("\n")}
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Methodology</h2>

<p class="mb-4">Posted rates come from this site's daily lender scrape, stored as weekly snapshots from March 1 to December 28, 2026, daily lowest-rate history from September 29 to December 28, and the rate-change tracker from March 4 to December 23. The weekly <a href="/data/mortgage-rate-history.csv" class="text-teal-600 hover:underline font-medium">mortgage rate history CSV</a> is the downloadable posted series. Bank of Canada figures come from the official policy-rate page, series V39079, and conventional 5-year posted series V80691335. Borrower-reported figures are monthly aggregates of rates ${ATTRIBUTION}. Collection began in October 2026 with a backfill to August 4. Only cells with N of at least ${PUBLIC_CELL_MIN_N} are published. No quotes, account names, or source links are included. Rules for collection, medians, and the N threshold are on the <a href="/methodology/" class="text-teal-600 hover:underline font-medium">methodology</a> page.</p>

<p class="mb-4">This page is general information, not a mortgage offer and not financial advice. Confirm any rate with the lender.</p>`;

  return {
    slug: YEAR_IN_REVIEW_SLUG,
    title,
    excerpt,
    content,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: YEAR_IN_REVIEW_DATE,
    updatedDate: YEAR_IN_REVIEW_MODIFIED,
    category: "rates" as const,
    tags: ["mortgage rates", "year in review", "Bank of Canada", "rate report", "2026"],
    readTime: 12,
    featured: true,
    image: "/logo.png",
  };
}
