/**
 * Data-led blog posts built from the site's own files on every build.
 *
 * - Weekly series: data/historical_rates.json, data/weekly-rate-file-snapshots.json,
 *   and data/rates.json through loadWeeklyHistory (the /mortgage-rate-history/ rows).
 * - Borrower-reported medians: src/data/community-rates.json, aggregates only.
 *   A median is quoted only when N is at least PUBLIC_MIN_N. Where reports were
 *   posted is never named.
 *
 * Nothing is interpolated or forecast. Each post's Updated date is the latest
 * snapshot date, so it moves with every scrape deploy.
 */
import { loadWeeklyHistory } from "./weeklyRateHistory.mjs";
import { communityRates, PUBLIC_MIN_N } from "./communityRates";
import { calculateMonthlyPayment } from "./mortgageMath";
import { formatCad, formatLongDate, formatPct, latestScrapeDate } from "./dataFormat";
import { publishedRates } from "./publishedRates";

export const TREND_SLUG = "canadian-mortgage-rate-trend-2026";
export const FIXED_VARIABLE_SLUG = "fixed-or-variable-mortgage-december-2026";
/** First publish date. The Updated date comes from the data. */
export const DATA_LED_PUBLISH_DATE = "2026-12-04";
export const RENEWAL_SLUG = "mortgage-renewal-rates-december-2026";
/** First publish date of the renewal post. The Updated date comes from the data. */
export const RENEWAL_PUBLISH_DATE = "2026-12-08";

const INSURED = "Insured (&lt;20% down)";
const UNINSURED = "Uninsured (20%+ down)";
const EXAMPLE_BALANCE = 500_000;
const AMORTIZATION_YEARS = 25;

interface WeekRow {
  week_start: string;
  lowest_5y_fixed_insured: number | null;
  lowest_5y_fixed_uninsured: number | null;
  lowest_5y_variable_insured: number | null;
  lowest_5y_variable_uninsured: number | null;
  big_five_median_5y_fixed_posted: number | null;
  big_bank_prime: number | null;
}

const KEYS = [
  "lowest_5y_fixed_insured",
  "lowest_5y_fixed_uninsured",
  "lowest_5y_variable_insured",
  "lowest_5y_variable_uninsured",
  "big_five_median_5y_fixed_posted",
  "big_bank_prime",
] as const;

export interface DataLedPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  updatedDate: string;
  tags: string[];
  readTime: number;
}

function pts(value: number): string {
  return `${Math.abs(value).toFixed(2)} percentage points`;
}

function signedPts(value: number): string {
  if (Math.abs(value) < 0.005) return "unchanged";
  return `${value > 0 ? "up" : "down"} ${pts(value)}`;
}

function laterOf(a: string, b: string | null): string {
  return b && b > a ? b : a;
}

function readTime(html: string): number {
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 220));
}

/** Weeks in which all six series have a stored value. */
export function completeWeeks(rows: WeekRow[]): WeekRow[] {
  return rows.filter((row) => KEYS.every((key) => row[key] != null));
}

interface ReportedWeek {
  weekStarting: string;
  fixed: number | null;
  fixedN: number;
  variable: number | null;
  variableN: number;
}

/** Complete community weeks, medians blanked below N = 10. */
export function reportedWeeks(payload = communityRates): ReportedWeek[] {
  const asOf = payload.asOf;
  const weeks = (payload.weekly?.weeks ?? []) as {
    weekStarting: string;
    fixed?: { n?: number; median?: number | null };
    variable?: { n?: number; median?: number | null };
  }[];
  return weeks
    .filter((week) => {
      const [y, m, d] = week.weekStarting.split("-").map(Number);
      const end = new Date(Date.UTC(y, m - 1, d + 6)).toISOString().slice(0, 10);
      return end <= asOf;
    })
    .map((week) => {
      const fixedN = week.fixed?.n ?? 0;
      const variableN = week.variable?.n ?? 0;
      return {
        weekStarting: week.weekStarting,
        fixed: fixedN >= PUBLIC_MIN_N ? week.fixed?.median ?? null : null,
        fixedN,
        variable: variableN >= PUBLIC_MIN_N ? week.variable?.median ?? null : null,
        variableN,
      };
    });
}

function historyRows(): { rows: WeekRow[]; asOf: string | null } {
  const history = loadWeeklyHistory();
  return { rows: history.rows as WeekRow[], asOf: history.asOf };
}

// ---------------------------------------------------------------------------
// Post 1: the 2026 trend
// ---------------------------------------------------------------------------

export function trendPost(): DataLedPost {
  const { rows, asOf } = historyRows();
  const window = completeWeeks(rows);
  const first = window[0];
  const last = window[window.length - 1];
  const asOfLabel = asOf ? formatLongDate(asOf) : "the latest snapshot";
  const reported = reportedWeeks().filter((week) => week.fixed != null && week.variable != null);
  const firstReported = reported[0];
  const lastReported = reported[reported.length - 1];
  const title = "Canadian mortgage rate trend in 2026: the weekly numbers";

  if (!first || !last) {
    return {
      slug: TREND_SLUG,
      title,
      excerpt: "The weekly mortgage rate trend is published when the rate files have a full week of data.",
      content: `<p class="mb-4">The weekly series is on the <a href="/mortgage-rate-history/">mortgage rate history</a> page.</p>`,
      date: DATA_LED_PUBLISH_DATE,
      updatedDate: laterOf(DATA_LED_PUBLISH_DATE, asOf),
      tags: ["mortgage rate trend", "rate history", "5-year fixed", "variable rate"],
      readTime: 3,
    };
  }

  const d = (key: (typeof KEYS)[number]) => (last[key] as number) - (first[key] as number);
  const gapFirst = (first.big_five_median_5y_fixed_posted as number) - (first.lowest_5y_fixed_uninsured as number);
  const gapLast = (last.big_five_median_5y_fixed_posted as number) - (last.lowest_5y_fixed_uninsured as number);
  const primeMoves = window.filter((row, index) => index > 0 && row.big_bank_prime !== window[index - 1].big_bank_prime);
  const primeLine = primeMoves.length
    ? primeMoves
        .map((row) => {
          const before = window[window.indexOf(row) - 1].big_bank_prime as number;
          return `from ${formatPct(before)} to ${formatPct(row.big_bank_prime)} in the week of ${formatLongDate(row.week_start)}`;
        })
        .join(", then ")
    : `unchanged at ${formatPct(last.big_bank_prime)}`;

  const excerpt = `From the week of ${formatLongDate(first.week_start)} to the week of ${formatLongDate(last.week_start)}, the lowest advertised 5-year fixed rose from ${formatPct(first.lowest_5y_fixed_insured)} to ${formatPct(last.lowest_5y_fixed_insured)} for ${INSURED.replace("&lt;", "<")} borrowers and from ${formatPct(first.lowest_5y_fixed_uninsured)} to ${formatPct(last.lowest_5y_fixed_uninsured)} for ${UNINSURED} borrowers, while the Big Five median posted rate went from ${formatPct(first.big_five_median_5y_fixed_posted)} to ${formatPct(last.big_five_median_5y_fixed_posted)}.`;

  const tableRows = window
    .map(
      (row) =>
        `<tr><td>${formatLongDate(row.week_start)}</td><td>${formatPct(row.lowest_5y_fixed_insured)}</td><td>${formatPct(row.lowest_5y_fixed_uninsured)}</td><td>${formatPct(row.lowest_5y_variable_insured)}</td><td>${formatPct(row.lowest_5y_variable_uninsured)}</td><td>${formatPct(row.big_five_median_5y_fixed_posted)}</td><td>${formatPct(row.big_bank_prime)}</td></tr>`,
    )
    .join("");

  const reportedRows = reportedWeeks()
    .map(
      (week) =>
        `<tr><td>${formatLongDate(week.weekStarting)}</td><td>${formatPct(week.fixed)}</td><td>${week.fixedN}</td><td>${formatPct(week.variable)}</td><td>${week.variableN}</td></tr>`,
    )
    .join("");

  const reportedLine =
    firstReported && lastReported && firstReported !== lastReported
      ? `<p class="mb-4">Borrowers tell a similar story. The weekly median 5-year fixed that borrowers self-reported online moved from ${formatPct(firstReported.fixed)} in the week of ${formatLongDate(firstReported.weekStarting)} (N = ${firstReported.fixedN}) to ${formatPct(lastReported.fixed)} in the week of ${formatLongDate(lastReported.weekStarting)} (N = ${lastReported.fixedN}). The reported variable median went from ${formatPct(firstReported.variable)} to ${formatPct(lastReported.variable)}. These figures are medians only. They are unverified and are not mortgage offers. A week appears only when both medians have at least ${PUBLIC_MIN_N} reports.</p>`
      : `<p class="mb-4">Borrower-reported weekly medians are published on the <a href="/real-mortgage-rates/">real mortgage rates</a> page once a week has at least ${PUBLIC_MIN_N} reports.</p>`;

  const content = `<p class="mb-4"><strong>Rates as of ${asOfLabel}.</strong> This post is rebuilt from the site's rate files on every deploy, so the numbers below match the <a href="/mortgage-rate-history/">weekly mortgage rate history</a> and its <a href="/data/mortgage-rate-history.csv">CSV</a>.</p>

<h2>The short version</h2>
<ul class="mb-4">
  <li>Lowest 5-year fixed, ${INSURED}: ${formatPct(first.lowest_5y_fixed_insured)} → ${formatPct(last.lowest_5y_fixed_insured)} (${signedPts(d("lowest_5y_fixed_insured"))}).</li>
  <li>Lowest 5-year fixed, ${UNINSURED}: ${formatPct(first.lowest_5y_fixed_uninsured)} → ${formatPct(last.lowest_5y_fixed_uninsured)} (${signedPts(d("lowest_5y_fixed_uninsured"))}).</li>
  <li>Lowest 5-year variable, ${INSURED}: ${formatPct(first.lowest_5y_variable_insured)} → ${formatPct(last.lowest_5y_variable_insured)} (${signedPts(d("lowest_5y_variable_insured"))}).</li>
  <li>Lowest 5-year variable, ${UNINSURED}: ${formatPct(first.lowest_5y_variable_uninsured)} → ${formatPct(last.lowest_5y_variable_uninsured)} (${signedPts(d("lowest_5y_variable_uninsured"))}).</li>
  <li>Big Five median 5-year fixed posted: ${formatPct(first.big_five_median_5y_fixed_posted)} → ${formatPct(last.big_five_median_5y_fixed_posted)} (${signedPts(d("big_five_median_5y_fixed_posted"))}).</li>
  <li>Big-bank prime: ${primeLine}.</li>
</ul>
<p class="mb-4">The window runs from the week of ${formatLongDate(first.week_start)} to the week of ${formatLongDate(last.week_start)}. Those are the ${window.length} weeks in which every series has a stored value. Earlier weeks are on the history page, but some of them have no posted-rate or prime snapshot, so they are left out of the comparison here rather than filled in.</p>

<h2>Advertised specials rose, posted rates did not</h2>
<p class="mb-4">The cheapest advertised 5-year fixed rates climbed over the window, while the Big Five posted median ${Math.abs(d("big_five_median_5y_fixed_posted")) < 0.005 ? "did not move" : d("big_five_median_5y_fixed_posted") < 0 ? "edged lower" : "rose"}. The gap between the posted median and the lowest ${UNINSURED} 5-year fixed went from ${pts(gapFirst)} to ${pts(gapLast)}. Posted rates matter for prepayment penalties and for the first renewal letter a bank sends. The lowest advertised rate is what a shopper can find. A narrower gap means less of a discount for someone who negotiates or switches.</p>
<p class="mb-4">Variable rates moved with prime. Big-bank prime went ${primeLine}, following the Bank of Canada's policy rate. The <a href="/prime-rate/">prime rate page</a> has the current figure and the <a href="/guides/bank-of-canada-rate-and-your-mortgage/">Bank of Canada guide</a> explains how a policy change reaches a variable payment.</p>
${reportedLine}

<h2>Week by week</h2>
<table>
  <thead><tr><th>Week starting</th><th>Lowest 5-yr fixed, ${INSURED}</th><th>Lowest 5-yr fixed, ${UNINSURED}</th><th>Lowest 5-yr variable, ${INSURED}</th><th>Lowest 5-yr variable, ${UNINSURED}</th><th>Big Five median 5-yr fixed posted</th><th>Big-bank prime</th></tr></thead>
  <tbody>${tableRows}</tbody>
</table>
<p class="mb-4">Each value is the latest stored snapshot in that Monday-to-Sunday week. "Lowest" is the minimum advertised rate in the scrape for that product. The set of lenders in the scrape can change from week to week, so a lowest rate can move because a lender joined, left, or failed to load. The history page lists the snapshot behind every cell.</p>

<h2>Borrower-reported weekly medians</h2>
<table>
  <thead><tr><th>Week starting</th><th>Reported median 5-yr fixed</th><th>N</th><th>Reported median 5-yr variable</th><th>N</th></tr></thead>
  <tbody>${reportedRows}</tbody>
</table>
<p class="mb-4">A dash means fewer than ${PUBLIC_MIN_N} reports that week. These are aggregates of rates self-reported by Canadian borrowers online, across both down-payment groups. The monthly <a href="/blog/below-the-line-mortgage-rate-report-december-2026/">Below-the-Line report</a> splits them further when N allows.</p>

<h2>How to use this</h2>
<p class="mb-4">If you are renewing, put your lender's offer next to the lowest advertised rate for your group on the <a href="/rates/5-year-fixed/">5-year fixed</a> or <a href="/rates/variable/">variable</a> table, then check it with the <a href="/tools/renewal-offer-checker/">renewal offer checker</a>. The daily line is on the <a href="/trends/">rate trends chart</a>. To cite these numbers, use the citation on the <a href="/mortgage-rate-history/">rate history page</a>. This is general information, not financial or mortgage advice.</p>`;

  return {
    slug: TREND_SLUG,
    title,
    excerpt,
    content,
    date: DATA_LED_PUBLISH_DATE,
    updatedDate: laterOf(DATA_LED_PUBLISH_DATE, asOf),
    tags: ["mortgage rate trend", "historical mortgage rates", "5-year fixed", "variable rate", "prime rate"],
    readTime: readTime(content),
  };
}

// ---------------------------------------------------------------------------
// Post 2: fixed or variable, from the current week
// ---------------------------------------------------------------------------

/** Quarter-point prime increases needed for a variable to pass a fixed that is `gap` points higher. */
export function quarterMovesToPass(gap: number): number {
  return Math.floor(Math.round(gap * 10000) / 2500) + 1;
}

function quarterMoves(gap: number): string {
  const moves = quarterMovesToPass(gap);
  return `${moves} quarter-point increase${moves === 1 ? "" : "s"}`;
}

export function fixedVariablePost(): DataLedPost {
  const { rows, asOf } = historyRows();
  const window = completeWeeks(rows);
  const last = window[window.length - 1];
  const asOfLabel = asOf ? formatLongDate(asOf) : "the latest snapshot";
  const title = "Fixed or variable in December 2026: the rate gap in numbers";
  const updatedDate = laterOf(DATA_LED_PUBLISH_DATE, asOf);
  const tags = ["fixed or variable", "variable rate", "5-year fixed", "prime rate", "mortgage renewal"];

  if (!last) {
    return {
      slug: FIXED_VARIABLE_SLUG,
      title,
      excerpt: "The fixed and variable gap is published when the rate files have a full week of data.",
      content: `<p class="mb-4">Compare today's shelves on the <a href="/rates/5-year-fixed/">5-year fixed</a> and <a href="/rates/variable/">variable</a> tables.</p>`,
      date: DATA_LED_PUBLISH_DATE,
      updatedDate,
      tags,
      readTime: 3,
    };
  }

  const fixedIns = last.lowest_5y_fixed_insured as number;
  const varIns = last.lowest_5y_variable_insured as number;
  const fixedUnins = last.lowest_5y_fixed_uninsured as number;
  const varUnins = last.lowest_5y_variable_uninsured as number;
  const prime = last.big_bank_prime as number;
  const gapIns = fixedIns - varIns;
  const gapUnins = fixedUnins - varUnins;
  const pay = (rate: number) => calculateMonthlyPayment(EXAMPLE_BALANCE, rate, AMORTIZATION_YEARS);
  const payGapIns = pay(fixedIns) - pay(varIns);
  const payGapUnins = pay(fixedUnins) - pay(varUnins);

  const reported = reportedWeeks().filter((week) => week.fixed != null && week.variable != null);
  const reportedRows = reported
    .map(
      (week) =>
        `<tr><td>${formatLongDate(week.weekStarting)}</td><td>${formatPct(week.fixed)} (N = ${week.fixedN})</td><td>${formatPct(week.variable)} (N = ${week.variableN})</td><td>${((week.fixed as number) - (week.variable as number)).toFixed(2)}</td></tr>`,
    )
    .join("");
  const firstR = reported[0];
  const lastR = reported[reported.length - 1];
  const reportedLine =
    firstR && lastR
      ? `Among rates borrowers self-reported online, the weekly median 5-year fixed sat ${((lastR.fixed as number) - (lastR.variable as number)).toFixed(2)} percentage points above the median variable in the week of ${formatLongDate(lastR.weekStarting)}, compared with ${((firstR.fixed as number) - (firstR.variable as number)).toFixed(2)} points in the week of ${formatLongDate(firstR.weekStarting)}.`
      : "";

  const gapHistory = window
    .slice(-8)
    .map(
      (row) =>
        `<tr><td>${formatLongDate(row.week_start)}</td><td>${((row.lowest_5y_fixed_insured as number) - (row.lowest_5y_variable_insured as number)).toFixed(2)}</td><td>${((row.lowest_5y_fixed_uninsured as number) - (row.lowest_5y_variable_uninsured as number)).toFixed(2)}</td><td>${formatPct(row.big_bank_prime)}</td></tr>`,
    )
    .join("");

  const excerpt = `As of ${asOfLabel}, the lowest advertised 5-year variable is ${pts(gapIns)} below the lowest 5-year fixed for ${INSURED.replace("&lt;", "<")} borrowers (${formatPct(varIns)} versus ${formatPct(fixedIns)}) and ${pts(gapUnins)} below for ${UNINSURED} borrowers (${formatPct(varUnins)} versus ${formatPct(fixedUnins)}). Here is what that gap means for a payment, and how far prime would have to rise to close it.`;

  const content = `<p class="mb-4"><strong>Rates as of ${asOfLabel}.</strong> Every number in this post comes from the site's own rate files and is rebuilt on each deploy. It is the same data as the <a href="/mortgage-rate-history/">weekly mortgage rate history</a>. Nothing here is a forecast.</p>

<h2>Today's gap</h2>
<table>
  <thead><tr><th>Group</th><th>Lowest 5-year fixed</th><th>Lowest 5-year variable</th><th>Gap</th><th>Payment difference on ${formatCad(EXAMPLE_BALANCE)}, ${AMORTIZATION_YEARS}-year amortization</th></tr></thead>
  <tbody>
    <tr><td>${INSURED}</td><td>${formatPct(fixedIns)}</td><td>${formatPct(varIns)}</td><td>${gapIns.toFixed(2)} points</td><td>${formatCad(payGapIns)} a month less on variable</td></tr>
    <tr><td>${UNINSURED}</td><td>${formatPct(fixedUnins)}</td><td>${formatPct(varUnins)}</td><td>${gapUnins.toFixed(2)} points</td><td>${formatCad(payGapUnins)} a month less on variable</td></tr>
  </tbody>
</table>
<p class="mb-4">Payments are monthly, at the rates in the table, using the same formula as the site's <a href="/tools/mortgage-calculator/">mortgage calculator</a>. Big-bank prime is ${formatPct(prime)}, so the lowest ${INSURED} variable is prime minus ${(prime - varIns).toFixed(2)} and the lowest ${UNINSURED} variable is prime minus ${(prime - varUnins).toFixed(2)}.</p>

<h2>How far prime would have to rise</h2>
<p class="mb-4">A variable rate follows prime. If prime rose by the full gap and stayed there, the variable rate would match today's fixed. For ${INSURED} borrowers the gap is ${pts(gapIns)}, so it would take ${quarterMoves(gapIns)} by the Bank of Canada for the variable to pass today's fixed. For ${UNINSURED} borrowers the gap is ${pts(gapUnins)}, so it would take ${quarterMoves(gapUnins)}. Even then, a variable borrower would have paid less in the months before the increases, so the break-even over a full term needs more than that. Fewer increases, or later ones, favour variable. Earlier or larger ones favour fixed.</p>
<p class="mb-4">That is arithmetic, not a forecast. Published bank forecasts for the policy rate are on the <a href="/mortgage-rate-forecast-2027/">2027 forecast page</a>.</p>

<h2>What borrowers are getting</h2>
<p class="mb-4">${reportedLine} The table uses weeks with at least ${PUBLIC_MIN_N} reports for both products. The medians are aggregates, unverified, and not mortgage offers.</p>
<table>
  <thead><tr><th>Week starting</th><th>Reported median 5-yr fixed</th><th>Reported median 5-yr variable</th><th>Gap (points)</th></tr></thead>
  <tbody>${reportedRows}</tbody>
</table>

<h2>The gap over the last eight weeks</h2>
<table>
  <thead><tr><th>Week starting</th><th>Gap, ${INSURED}</th><th>Gap, ${UNINSURED}</th><th>Big-bank prime</th></tr></thead>
  <tbody>${gapHistory}</tbody>
</table>
<p class="mb-4">Each gap is the lowest advertised 5-year fixed minus the lowest advertised 5-year variable for that group, from the latest snapshot in the week.</p>

<h2>Other things that decide it</h2>
<ul class="mb-4">
  <li><strong>Penalty.</strong> Breaking a variable usually costs three months' interest. A fixed at a big bank can cost an interest-rate differential based on posted rates. Price both with the <a href="/tools/mortgage-penalty-calculator/">mortgage penalty calculator</a>.</li>
  <li><strong>Payment type.</strong> Some variables have a fixed payment that shifts more to interest when prime rises, and others reset the payment. Ask which one a lender offers.</li>
  <li><strong>Room in the budget.</strong> If the payment rise from a 0.25-point prime increase would strain you, the lower variable rate is worth less than it looks. Test a higher rate in the <a href="/tools/mortgage-calculator/">mortgage calculator</a>.</li>
  <li><strong>Locking in later.</strong> Many variable mortgages can be converted to a fixed term at the lender's rate on the day you convert. The <a href="/guides/should-i-lock-in-variable-rate/">lock-in guide</a> covers when that helps.</li>
</ul>
<p class="mb-4">Background on the choice is in the <a href="/guides/fixed-vs-variable-mortgage-2026/">fixed or variable guide</a>. Today's shelves are on the <a href="/rates/5-year-fixed/">5-year fixed</a> and <a href="/rates/variable/">variable</a> tables, and the daily line is on the <a href="/trends/">rate trends chart</a>. This is general information, not financial or mortgage advice.</p>`;

  return {
    slug: FIXED_VARIABLE_SLUG,
    title,
    excerpt,
    content,
    date: DATA_LED_PUBLISH_DATE,
    updatedDate,
    tags,
    readTime: readTime(content),
  };
}

// ---------------------------------------------------------------------------
// Post 3: current mortgage renewal rates, by term
// ---------------------------------------------------------------------------

const BIG_FIVE_SLUGS = ["td", "rbc", "cibc", "bmo", "scotiabank"];
/** Renewal example: balance left and amortization left at a typical first renewal. */
export const RENEWAL_BALANCE = 400_000;
export const RENEWAL_YEARS_LEFT = 20;

export interface RenewalTerm {
  label: string;
  termMonths: number;
  rateType: "fixed" | "variable";
}

export const RENEWAL_TERMS: RenewalTerm[] = [
  { label: "1-year fixed", termMonths: 12, rateType: "fixed" },
  { label: "2-year fixed", termMonths: 24, rateType: "fixed" },
  { label: "3-year fixed", termMonths: 36, rateType: "fixed" },
  { label: "4-year fixed", termMonths: 48, rateType: "fixed" },
  { label: "5-year fixed", termMonths: 60, rateType: "fixed" },
  { label: "5-year variable", termMonths: 60, rateType: "variable" },
];

interface RateRow {
  lender_slug?: string;
  term_months: number;
  rate_type: string;
  rate: number;
  mortgage_type?: string | null;
  posted_rate?: number | null;
  scraped_at?: string | null;
}

export interface RenewalTermRow extends RenewalTerm {
  lowestInsured: number | null;
  lowestUninsured: number | null;
  lenders: number;
  /** Median of one posted rate per Big Five bank, the same rule the rate history uses for 5-year fixed. */
  bigFivePosted: number | null;
  bigFiveBanks: number;
}

function medianOf(values: number[]): number | null {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid];
  return Math.round(((sorted[mid - 1] + sorted[mid]) / 2) * 10000) / 10000;
}

function minOf(values: number[]): number | null {
  return values.length ? Math.min(...values) : null;
}

/** Lowest advertised rate per term and group, and the Big Five posted median, from today's rate file. */
export function renewalTermRows(rates: readonly RateRow[] = publishedRates as RateRow[]): RenewalTermRow[] {
  return RENEWAL_TERMS.map((term) => {
    const rows = rates.filter(
      (row) => Number(row.term_months) === term.termMonths && row.rate_type === term.rateType && row.rate > 0,
    );
    const posted: number[] = [];
    for (const slug of BIG_FIVE_SLUGS) {
      const bankRows = rows.filter((row) => row.lender_slug === slug && (row.posted_rate ?? 0) > 0);
      if (!bankRows.length) continue;
      const uninsured = bankRows.filter((row) => row.mortgage_type === "uninsured");
      const pool = uninsured.length ? uninsured : bankRows;
      posted.push([...pool].sort((a, b) => a.rate - b.rate)[0].posted_rate as number);
    }
    return {
      ...term,
      lowestInsured: minOf(rows.filter((row) => row.mortgage_type === "insured").map((row) => row.rate)),
      lowestUninsured: minOf(rows.filter((row) => row.mortgage_type === "uninsured").map((row) => row.rate)),
      lenders: new Set(rows.map((row) => row.lender_slug).filter(Boolean)).size,
      bigFivePosted: medianOf(posted),
      bigFiveBanks: posted.length,
    };
  });
}

export interface ReportedCell {
  median: number | null;
  n: number;
}

/** Borrower-reported 30-day median for one term and group. Median is null below N = 10. */
export function reportedCell(
  termMonths: number,
  rateType: "fixed" | "variable",
  insured: "insured" | "uninsured" | "all",
  payload = communityRates,
): ReportedCell {
  const cell = payload.distributions.find(
    (item) => item.termMonths === termMonths && item.rateType === rateType && item.insured === insured,
  );
  const n = cell?.n ?? 0;
  return { median: cell && n >= PUBLIC_MIN_N ? cell.median : null, n };
}

function reportedText(cell: ReportedCell): string {
  return cell.median == null ? "—" : `${formatPct(cell.median)} (N = ${cell.n})`;
}

export function renewalRatesPost(): DataLedPost {
  const terms = renewalTermRows();
  const dataDate = latestScrapeDate(publishedRates as RateRow[]);
  const { rows } = historyRows();
  const window = completeWeeks(rows);
  const asOf = dataDate ?? null;
  const asOfLabel = asOf ? formatLongDate(asOf) : "the latest snapshot";
  const updatedDate = laterOf(RENEWAL_PUBLISH_DATE, asOf);
  const reportWindow = communityRates.windows["30d"];
  const reportRange = `${formatLongDate(reportWindow.from)} to ${formatLongDate(reportWindow.to)}`;
  const title = "Current mortgage renewal rates in Canada: December 2026 numbers by term";
  const tags = ["mortgage renewal", "renewal rates", "3-year fixed", "5-year fixed", "posted rates"];

  const five = terms.find((term) => term.termMonths === 60 && term.rateType === "fixed");
  const three = terms.find((term) => term.termMonths === 36 && term.rateType === "fixed");
  const fiveReported = reportedCell(60, "fixed", "all");
  const threeReported = reportedCell(36, "fixed", "all");

  if (!five || five.bigFivePosted == null || five.lowestUninsured == null || !three || three.bigFivePosted == null) {
    return {
      slug: RENEWAL_SLUG,
      title,
      excerpt: "Renewal rates by term are published when the rate file has today's posted and advertised rates.",
      content: `<p class="mb-4">Compare a renewal offer on the <a href="/rates/5-year-fixed/">5-year fixed</a> table and the <a href="/mortgage-rate-history/">mortgage rate history</a>.</p>`,
      date: RENEWAL_PUBLISH_DATE,
      updatedDate,
      tags,
      readTime: 3,
    };
  }

  const pay = (rate: number) => calculateMonthlyPayment(RENEWAL_BALANCE, rate, RENEWAL_YEARS_LEFT);
  const postedGap5 = five.bigFivePosted - five.lowestUninsured;
  const postedGap3 = three.bigFivePosted - (three.lowestUninsured ?? three.bigFivePosted);
  const payPosted = pay(five.bigFivePosted);
  const payLowest = pay(five.lowestUninsured);
  const payReported = fiveReported.median != null ? pay(fiveReported.median) : null;

  const termRows = terms
    .map(
      (term) =>
        `<tr><td>${term.label}</td><td>${formatPct(term.lowestInsured)}</td><td>${formatPct(term.lowestUninsured)}</td><td>${formatPct(term.bigFivePosted)}${term.bigFiveBanks && term.bigFiveBanks < 5 ? ` (${term.bigFiveBanks} of 5 banks)` : ""}</td><td>${term.lenders}</td></tr>`,
    )
    .join("");

  const reportedRows = terms
    .map((term) => {
      const ins = reportedCell(term.termMonths, term.rateType, "insured");
      const unins = reportedCell(term.termMonths, term.rateType, "uninsured");
      const all = reportedCell(term.termMonths, term.rateType, "all");
      return `<tr><td>${term.label}</td><td>${reportedText(ins)}</td><td>${reportedText(unins)}</td><td>${reportedText(all)}</td></tr>`;
    })
    .join("");

  const recent = window.slice(-6);
  const weeklyRows = recent
    .map((row) => {
      const reported = reportedWeeks().find((week) => week.weekStarting === row.week_start);
      const reportedFixed = reported?.fixed != null ? `${formatPct(reported.fixed)} (N = ${reported.fixedN})` : "—";
      return `<tr><td>${formatLongDate(row.week_start)}</td><td>${formatPct(row.lowest_5y_fixed_insured)}</td><td>${formatPct(row.lowest_5y_fixed_uninsured)}</td><td>${formatPct(row.big_five_median_5y_fixed_posted)}</td><td>${reportedFixed}</td></tr>`;
    })
    .join("");
  const firstRecent = recent[0];
  const lastRecent = recent[recent.length - 1];
  const moved = (from: number, to: number) =>
    Math.abs(to - from) < 0.005 ? `stayed at ${formatPct(to)}` : `went ${signedPts(to - from)}, from ${formatPct(from)} to ${formatPct(to)}`;
  const recentLine =
    firstRecent && lastRecent && firstRecent !== lastRecent
      ? `<p class="mb-4">Over these ${recent.length} weeks the lowest 5-year fixed for ${UNINSURED} borrowers ${moved(firstRecent.lowest_5y_fixed_uninsured as number, lastRecent.lowest_5y_fixed_uninsured as number)}, and the Big Five posted median ${moved(firstRecent.big_five_median_5y_fixed_posted as number, lastRecent.big_five_median_5y_fixed_posted as number)}. The full weekly series${rows[0] ? ` from the week of ${formatLongDate(rows[0].week_start)}` : ""} is on the <a href="/mortgage-rate-history/">mortgage rate history</a> page.</p>`
      : "";

  const reportedFiveLine =
    fiveReported.median != null && payReported != null
      ? ` At the borrower-reported 30-day median 5-year fixed of ${formatPct(fiveReported.median)} (N = ${fiveReported.n}), it is ${formatCad(payReported)}, or ${formatCad(payPosted - payReported)} a month less than the posted median.`
      : "";
  const reportedThreeLine =
    threeReported.median != null
      ? ` Borrowers self-reported a median 3-year fixed of ${formatPct(threeReported.median)} (N = ${threeReported.n}) over the same 30 days.`
      : "";

  const excerpt = `As of ${asOfLabel}, the Big Five banks' median posted 5-year fixed is ${formatPct(five.bigFivePosted)}, while the lowest advertised 5-year fixed is ${formatPct(five.lowestInsured)} for ${INSURED.replace("&lt;", "<")} borrowers and ${formatPct(five.lowestUninsured)} for ${UNINSURED} borrowers. Here are renewal rates for every common term, what borrowers report actually getting, and what the gap costs a month.`;

  const content = `<p class="mb-4"><strong>Rates as of ${asOfLabel}.</strong> This post is rebuilt from the site's rate files on every deploy. Advertised and posted rates come from the same daily scrape as the <a href="/rates/5-year-fixed/">rate tables</a>. Borrower figures are medians of rates ${communityRates.attribution} from ${reportRange}.</p>

<h2>The short version</h2>
<ul class="mb-4">
  <li>Big Five median posted 5-year fixed: ${formatPct(five.bigFivePosted)}. Lowest advertised 5-year fixed: ${formatPct(five.lowestInsured)} ${INSURED}, ${formatPct(five.lowestUninsured)} ${UNINSURED}. That is ${pts(postedGap5)} between the posted median and the lowest ${UNINSURED} rate.</li>
  <li>Big Five median posted 3-year fixed: ${formatPct(three.bigFivePosted)}. Lowest advertised 3-year fixed: ${formatPct(three.lowestInsured)} ${INSURED}, ${formatPct(three.lowestUninsured)} ${UNINSURED}, a gap of ${pts(postedGap3)} for the ${UNINSURED} group.${reportedThreeLine}</li>
  <li>On a ${formatCad(RENEWAL_BALANCE)} balance with ${RENEWAL_YEARS_LEFT} years left, renewing at the posted median 5-year fixed costs ${formatCad(payPosted)} a month. At the lowest ${UNINSURED} 5-year fixed it is ${formatCad(payLowest)}, ${formatCad(payPosted - payLowest)} a month less.${reportedFiveLine}</li>
</ul>

<h2>Renewal rates by term today</h2>
<table>
  <thead><tr><th>Term</th><th>Lowest advertised, ${INSURED}</th><th>Lowest advertised, ${UNINSURED}</th><th>Big Five median posted</th><th>Lenders quoting</th></tr></thead>
  <tbody>${termRows}</tbody>
</table>
<p class="mb-4">"Lowest advertised" is the minimum rate in the scrape for that term and group. "Big Five median posted" takes one posted rate from each of TD, RBC, CIBC, BMO, and Scotiabank and reports the median. Posted rates are the figures a first renewal letter often starts from, and they are what big-bank prepayment penalties are based on. A dash means no lender in the scrape quoted that cell today.</p>

<h2>What borrowers report getting</h2>
<table>
  <thead><tr><th>Term</th><th>Reported median, ${INSURED}</th><th>Reported median, ${UNINSURED}</th><th>Reported median, all reports</th></tr></thead>
  <tbody>${reportedRows}</tbody>
</table>
<p class="mb-4">Medians of rates ${communityRates.attribution} from ${reportRange}. A median is shown only when at least ${PUBLIC_MIN_N} reports fall in that cell, and a dash means fewer. Many reports do not say whether the mortgage is insured, so the "all reports" column is the largest sample. The reports are not split by renewal, switch, or purchase. ${communityRates.disclaimer}</p>

<h2>What the gap costs a month</h2>
<p class="mb-4">The arithmetic below uses a ${formatCad(RENEWAL_BALANCE)} balance with ${RENEWAL_YEARS_LEFT} years of amortization left, a common position at a first renewal. It shows today's rates side by side. It is arithmetic, not a forecast of any rate.</p>
<table>
  <thead><tr><th>5-year fixed rate used</th><th>Rate</th><th>Monthly payment</th></tr></thead>
  <tbody>
    <tr><td>Big Five median posted</td><td>${formatPct(five.bigFivePosted)}</td><td>${formatCad(payPosted)}</td></tr>
    ${fiveReported.median != null && payReported != null ? `<tr><td>Borrower-reported median, all reports (N = ${fiveReported.n})</td><td>${formatPct(fiveReported.median)}</td><td>${formatCad(payReported)}</td></tr>` : ""}
    <tr><td>Lowest advertised, ${UNINSURED}</td><td>${formatPct(five.lowestUninsured)}</td><td>${formatCad(payLowest)}</td></tr>
    ${five.lowestInsured != null ? `<tr><td>Lowest advertised, ${INSURED}</td><td>${formatPct(five.lowestInsured)}</td><td>${formatCad(pay(five.lowestInsured))}</td></tr>` : ""}
  </tbody>
</table>
<p class="mb-4">Over a five-year term, a ${formatCad(payPosted - payLowest)} monthly difference adds up to ${formatCad((payPosted - payLowest) * 60)} in payments. Run your own balance in the <a href="/tools/mortgage-renewal-calculator/">mortgage renewal calculator</a>.</p>

<h2>The last six weeks</h2>
<table>
  <thead><tr><th>Week starting</th><th>Lowest 5-yr fixed, ${INSURED}</th><th>Lowest 5-yr fixed, ${UNINSURED}</th><th>Big Five median 5-yr fixed posted</th><th>Borrower-reported median 5-yr fixed</th></tr></thead>
  <tbody>${weeklyRows}</tbody>
</table>
${recentLine}
<p class="mb-4">Each value is the latest stored snapshot in that Monday-to-Sunday week. The daily line is on the <a href="/trends/">rate trends chart</a>.</p>

<h2>Using these numbers at renewal</h2>
<ul class="mb-4">
  <li><strong>Which column is yours.</strong> If your mortgage was insured when you took it out, lenders often price the renewal from the ${INSURED} column, as long as the insurance carries over. Ask your lender which column applies. The <a href="/rates/insured/">insured</a> and <a href="/rates/uninsured/">uninsured</a> tables list every lender.</li>
  <li><strong>Check the offer.</strong> Put the rate in your renewal letter into the <a href="/tools/renewal-offer-checker/">renewal offer checker</a> to see where it sits among borrower-reported rates for the same term.</li>
  <li><strong>Switching.</strong> A rate below your lender's offer may mean moving lenders at maturity. The <a href="/guides/switching-mortgage-lenders-at-renewal/">switching guide</a> covers the steps and costs.</li>
</ul>
<p class="mb-4">To cite these numbers, use the citation on the <a href="/mortgage-rate-history/">rate history page</a>. This is general information, not financial or mortgage advice.</p>`;

  return {
    slug: RENEWAL_SLUG,
    title,
    excerpt,
    content,
    date: RENEWAL_PUBLISH_DATE,
    updatedDate,
    tags,
    readTime: readTime(content),
  };
}
