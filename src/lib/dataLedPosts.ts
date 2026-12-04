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
import { formatCad, formatLongDate, formatPct } from "./dataFormat";

export const TREND_SLUG = "canadian-mortgage-rate-trend-2026";
export const FIXED_VARIABLE_SLUG = "fixed-or-variable-mortgage-december-2026";
/** First publish date. The Updated date comes from the data. */
export const DATA_LED_PUBLISH_DATE = "2026-12-04";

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
