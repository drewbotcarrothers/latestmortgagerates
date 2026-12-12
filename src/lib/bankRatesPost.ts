/**
 * Data-led post: Canadian bank mortgage rates, built from the site's own files.
 *
 * - data/rates.json (through publishedRates): posted and advertised rates for the
 *   Big Five banks and every other tracked lender.
 * - loadWeeklyHistory(): the /mortgage-rate-history/ weekly rows.
 * - src/data/community-rates.json: borrower reports matched to the Big Five,
 *   pooled into one aggregate per product. Quoted only when N >= PUBLIC_MIN_N.
 *   Where reports were posted is never named.
 *
 * Nothing is typed in, interpolated, or forecast. The Updated date is the rate
 * file's scrape date.
 */
import { BIG_FIVE, bigFivePostedMedian, loadWeeklyHistory, median, positiveRate } from "./weeklyRateHistory.mjs";
import { BIG5_SLUGS, communityRates, PUBLIC_MIN_N, type CommunityRates } from "./communityRates";
import { calculateMonthlyPaymentSemiAnnual } from "./mortgageMath";
import { formatCad, formatLongDate, formatPct, latestScrapeDate } from "./dataFormat";
import { publishedRates } from "./publishedRates";

export const BANK_RATES_SLUG = "canadian-bank-mortgage-rates-december-2026";
/** First publish date. The Updated date comes from the rate file. */
export const BANK_RATES_PUBLISH_DATE = "2026-12-11";
export const BANK_EXAMPLE_BALANCE = 500_000;
export const BANK_EXAMPLE_YEARS = 25;
/** Rate file older than this many days (vs. the build date) gets a staleness note. */
export const STALE_AFTER_DAYS = 3;

const INSURED = "Insured (&lt;20% down)";
const UNINSURED = "Uninsured (20%+ down)";

export type Status = "insured" | "uninsured";

export interface RateRow {
  lender_slug: string;
  lender_name?: string;
  term_months: number;
  rate_type: string;
  mortgage_type?: string | null;
  rate: number;
  posted_rate?: number | null;
  scraped_at?: string;
}

export interface Product {
  key: string;
  label: string;
  term: number;
  type: "fixed" | "variable";
}

export const PRODUCTS: Product[] = [
  { key: "1f", label: "1-year fixed", term: 12, type: "fixed" },
  { key: "2f", label: "2-year fixed", term: 24, type: "fixed" },
  { key: "3f", label: "3-year fixed", term: 36, type: "fixed" },
  { key: "4f", label: "4-year fixed", term: 48, type: "fixed" },
  { key: "5f", label: "5-year fixed", term: 60, type: "fixed" },
  { key: "5v", label: "5-year variable", term: 60, type: "variable" },
];

const BIG_FIVE_SLUGS = new Set<string>(BIG_FIVE.map((bank) => bank.slug));

function isProduct(row: RateRow, product: Product): boolean {
  return Number(row.term_months) === product.term && row.rate_type === product.type && positiveRate(row.rate) != null;
}

/**
 * One posted rate per Big Five bank for a product. Same rule as the 5-year
 * fixed posted median on the rate history: prefer the uninsured row, otherwise
 * any row with a posted rate; within that pool keep the posted rate on the
 * lowest advertised rate.
 */
export function bankPosted(rows: readonly RateRow[], slug: string, product: Product): number | null {
  const bankRows = rows.filter(
    (row) => row.lender_slug === slug && isProduct(row, product) && positiveRate(row.posted_rate) != null,
  );
  if (!bankRows.length) return null;
  const uninsured = bankRows.filter((row) => row.mortgage_type === "uninsured");
  const pool = uninsured.length ? uninsured : bankRows;
  const chosen = [...pool].sort((a, b) => Number(a.rate) - Number(b.rate))[0];
  return positiveRate(chosen.posted_rate);
}

function lowest(
  rows: readonly RateRow[],
  product: Product,
  status: Status,
  bigFive: boolean,
  discountedOnly = false,
): number | null {
  const rates = rows
    .filter((row) => BIG_FIVE_SLUGS.has(row.lender_slug) === bigFive)
    .filter((row) => isProduct(row, product) && row.mortgage_type === status)
    .filter((row) => !discountedOnly || positiveRate(row.posted_rate) == null || Number(row.rate) < Number(row.posted_rate))
    .map((row) => Number(row.rate));
  return rates.length ? Math.min(...rates) : null;
}

export interface ProductSummary {
  product: Product;
  postedMedian: number | null;
  postedBanks: number;
  bigFiveLowest: Record<Status, number | null>;
  othersLowest: Record<Status, number | null>;
  othersCount: number;
  /** Lowest Big Five insured rate that is below the bank's own posted rate. */
  bigFiveInsuredDiscounted: number | null;
}

export function summarize(rows: readonly RateRow[], product: Product): ProductSummary {
  const posted = BIG_FIVE.map((bank) => bankPosted(rows, bank.slug, product)).filter((v): v is number => v != null);
  const others = new Set(
    rows.filter((row) => !BIG_FIVE_SLUGS.has(row.lender_slug) && isProduct(row, product)).map((row) => row.lender_slug),
  );
  return {
    product,
    postedMedian: median(posted),
    postedBanks: posted.length,
    bigFiveLowest: { insured: lowest(rows, product, "insured", true), uninsured: lowest(rows, product, "uninsured", true) },
    othersLowest: { insured: lowest(rows, product, "insured", false), uninsured: lowest(rows, product, "uninsured", false) },
    othersCount: others.size,
    bigFiveInsuredDiscounted: lowest(rows, product, "insured", true, true),
  };
}

export interface BankRow {
  slug: string;
  name: string;
  posted: number | null;
  advertised: Record<Status, number | null>;
}

/** 5-year fixed shelf for each Big Five bank. */
export function bigFiveFiveYear(rows: readonly RateRow[]): BankRow[] {
  const product = PRODUCTS.find((item) => item.key === "5f") as Product;
  return BIG_FIVE.map((bank) => {
    const own = rows.filter((row) => row.lender_slug === bank.slug && isProduct(row, product));
    const best = (status: Status) => {
      const rates = own.filter((row) => row.mortgage_type === status).map((row) => Number(row.rate));
      return rates.length ? Math.min(...rates) : null;
    };
    return {
      slug: bank.slug,
      name: bank.name,
      posted: bankPosted(rows, bank.slug, product),
      advertised: { insured: best("insured"), uninsured: best("uninsured") },
    };
  });
}

export interface PooledReport {
  label: string;
  term: number;
  type: "fixed" | "variable";
  n: number;
  median: number | null;
}

/** Borrower reports matched to the Big Five, pooled per product. Median only when N >= PUBLIC_MIN_N. */
export function pooledBigFiveReports(payload: CommunityRates = communityRates): PooledReport[] {
  const wanted = [
    { label: "3-year fixed", term: 36, type: "fixed" as const },
    { label: "5-year fixed", term: 60, type: "fixed" as const },
    { label: "5-year variable", term: 60, type: "variable" as const },
  ];
  const big5 = new Set<string>(BIG5_SLUGS);
  return wanted.map((item) => {
    const rates = payload.lenders
      .filter((lender) => big5.has(lender.slug))
      .flatMap((lender) => lender.products)
      .filter((p) => p.termMonths === item.term && p.rateType === item.type)
      .flatMap((p) => p.rates);
    return { ...item, n: rates.length, median: rates.length >= PUBLIC_MIN_N ? median(rates) : null };
  });
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

function pts(value: number): string {
  return `${Math.abs(value).toFixed(2)} percentage points`;
}

function readTime(html: string): number {
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 220));
}

function payment(rate: number | null): number | null {
  return rate == null ? null : calculateMonthlyPaymentSemiAnnual(BANK_EXAMPLE_BALANCE, rate, BANK_EXAMPLE_YEARS);
}

export interface BankRatesPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  updatedDate: string;
  tags: string[];
  readTime: number;
  dataDate: string | null;
  stale: boolean;
}

export function bankRatesPost(
  rows: readonly RateRow[] = publishedRates as unknown as RateRow[],
  today: string = new Date().toISOString().slice(0, 10),
): BankRatesPost {
  const dataDate = latestScrapeDate(rows);
  const asOfLabel = dataDate ? formatLongDate(dataDate) : "the latest rate file";
  const stale = dataDate ? daysBetween(dataDate, today) > STALE_AFTER_DAYS : true;
  const updatedDate = dataDate && dataDate > BANK_RATES_PUBLISH_DATE ? dataDate : BANK_RATES_PUBLISH_DATE;
  const title = "Canadian bank mortgage rates in December 2026: the Big Five by the numbers";
  const tags = ["bank mortgage rates", "Big Five banks", "posted rates", "5-year fixed", "variable rate"];

  const summaries = PRODUCTS.map((product) => summarize(rows, product));
  const five = summaries.find((s) => s.product.key === "5f") as ProductSummary;
  const fiveV = summaries.find((s) => s.product.key === "5v") as ProductSummary;
  const banks = bigFiveFiveYear(rows);
  const pooled = pooledBigFiveReports();
  const pooledFive = pooled.find((p) => p.term === 60 && p.type === "fixed") as PooledReport;
  const pooledVar = pooled.find((p) => p.term === 60 && p.type === "variable") as PooledReport;

  const history = loadWeeklyHistory();
  const weeks = (history.rows as {
    week_start: string;
    big_five_median_5y_fixed_posted: number | null;
    lowest_5y_fixed_uninsured: number | null;
    big_bank_prime: number | null;
  }[]).filter((row) => row.big_five_median_5y_fixed_posted != null && row.lowest_5y_fixed_uninsured != null);
  const recent = weeks.slice(-6);
  const prime = [...(history.rows as { big_bank_prime: number | null }[])].reverse().find((r) => r.big_bank_prime != null)
    ?.big_bank_prime ?? null;

  if (five.postedMedian == null || five.bigFiveLowest.uninsured == null) {
    return {
      slug: BANK_RATES_SLUG,
      title,
      excerpt: "Big Five bank mortgage rates are published here when the rate file has their 5-year fixed shelf.",
      content: `<p class="mb-4">Today's bank rates are on the <a href="/rates/5-year-fixed/">5-year fixed table</a> and the weekly series is on the <a href="/mortgage-rate-history/">mortgage rate history</a> page. The daily line is on the <a href="/trends/">rate trends chart</a>.</p>`,
      date: BANK_RATES_PUBLISH_DATE,
      updatedDate,
      tags,
      readTime: 3,
      dataDate,
      stale,
    };
  }

  const discountOffPosted = five.postedMedian - (five.bigFiveLowest.uninsured as number);
  const bankGap = five.othersLowest.uninsured != null ? (five.bigFiveLowest.uninsured as number) - five.othersLowest.uninsured : null;
  const pay = {
    posted: payment(five.postedMedian),
    bank: payment(five.bigFiveLowest.uninsured),
    others: payment(five.othersLowest.uninsured),
    reported: payment(pooledFive.median),
  };

  const staleNote = stale
    ? `<p class="mb-4"><strong>Note:</strong> the newest rate file on this build is dated ${asOfLabel}, more than ${STALE_AFTER_DAYS} days before this page was built. Every figure below is as of ${asOfLabel}. Lenders may have changed rates since.</p>`
    : "";

  const excerpt = `As of ${asOfLabel}, the Big Five banks' median posted 5-year fixed is ${formatPct(five.postedMedian)}, their lowest advertised ${UNINSURED} 5-year fixed is ${formatPct(five.bigFiveLowest.uninsured)}, and the lowest at the other ${five.othersCount} tracked lenders is ${formatPct(five.othersLowest.uninsured)}.`;

  const termRows = summaries
    .map((s) => {
      const gap =
        s.bigFiveLowest.uninsured != null && s.othersLowest.uninsured != null
          ? (s.bigFiveLowest.uninsured - s.othersLowest.uninsured).toFixed(2)
          : "—";
      return `<tr><td>${s.product.label}</td><td>${formatPct(s.postedMedian)} (${s.postedBanks} of 5)</td><td>${formatPct(s.bigFiveLowest.uninsured)}</td><td>${formatPct(s.othersLowest.uninsured)}</td><td>${gap}</td></tr>`;
    })
    .join("");

  const insuredRows = summaries
    .filter((s) => s.bigFiveLowest.insured != null || s.othersLowest.insured != null)
    .map((s) => {
      const bank =
        s.bigFiveInsuredDiscounted != null
          ? formatPct(s.bigFiveInsuredDiscounted)
          : s.bigFiveLowest.insured != null
            ? `Posted only (${formatPct(s.bigFiveLowest.insured)})`
            : "—";
      return `<tr><td>${s.product.label}</td><td>${bank}</td><td>${formatPct(s.othersLowest.insured)}</td></tr>`;
    })
    .join("");

  const bankRows = banks
    .map(
      (bank) =>
        `<tr><td>${bank.name}</td><td>${formatPct(bank.posted)}</td><td>${formatPct(bank.advertised.uninsured)}</td><td>${bank.advertised.insured == null ? "Not listed" : formatPct(bank.advertised.insured)}</td></tr>`,
    )
    .join("");

  const pooledRows = pooled
    .map((p) => `<tr><td>${p.label}</td><td>${p.median == null ? "—" : formatPct(p.median)}</td><td>${p.n}</td></tr>`)
    .join("");

  const gaps = recent.map((row) => ((row.big_five_median_5y_fixed_posted as number) - (row.lowest_5y_fixed_uninsured as number)).toFixed(2));
  const historyLine =
    recent.length > 1
      ? gaps.every((gap) => gap === gaps[0])
        ? `The gap between the Big Five posted median and the lowest ${UNINSURED} 5-year fixed has been ${gaps[0]} points in each of the last ${recent.length} weeks.`
        : `Over the last ${recent.length} weeks the gap between the Big Five posted median and the lowest ${UNINSURED} 5-year fixed went from ${gaps[0]} to ${gaps[gaps.length - 1]} points.`
      : "";
  const historyRows = recent
    .map((row) => {
      const gap = (row.big_five_median_5y_fixed_posted as number) - (row.lowest_5y_fixed_uninsured as number);
      return `<tr><td>${formatLongDate(row.week_start)}</td><td>${formatPct(row.big_five_median_5y_fixed_posted)}</td><td>${formatPct(row.lowest_5y_fixed_uninsured)}</td><td>${gap.toFixed(2)}</td></tr>`;
    })
    .join("");

  const reportedLine =
    pooledFive.median != null
      ? `Borrowers who reported a 5-year fixed at one of the five banks put the pooled median at ${formatPct(pooledFive.median)} (N = ${pooledFive.n}), ${pts(five.postedMedian - pooledFive.median)} below the median posted rate.`
      : `There are ${pooledFive.n} borrower reports of a 5-year fixed at the five banks in the current file, under the ${PUBLIC_MIN_N} needed to publish a median.`;
  const belowAdvertised =
    pooledFive.median != null && pooledFive.median < (five.bigFiveLowest.uninsured as number)
      ? ` That is also ${pts((five.bigFiveLowest.uninsured as number) - pooledFive.median)} below the lowest 5-year fixed any of the five banks advertises for ${UNINSURED} borrowers. With insured and uninsured reports combined, many borrowers report a rate below the bank's published special.`
      : "";
  const reportedVarLine =
    pooledVar.median != null
      ? ` For the 5-year variable the pooled reported median is ${formatPct(pooledVar.median)} (N = ${pooledVar.n})${prime != null ? `, ${pts(prime - pooledVar.median)} under big-bank prime of ${formatPct(prime)}` : ""}.`
      : "";

  const content = `<p class="mb-4"><strong>Rates as of ${asOfLabel}.</strong> This post is rebuilt from the site's rate file on every deploy. The Big Five here are RBC, TD, BMO, Scotiabank and CIBC. "Posted" is the rate a bank publishes as its standard rate. "Advertised" is the lowest special or published rate in the file for that product. Bank-owned digital brands, credit unions, monoline lenders and other banks count as "other tracked lenders".</p>
${staleNote}
<h2>The short version</h2>
<ul class="mb-4">
  <li>Big Five median posted 5-year fixed: ${formatPct(five.postedMedian)} (${five.postedBanks} of 5 banks list one).</li>
  <li>Lowest advertised 5-year fixed at a Big Five bank, ${UNINSURED}: ${formatPct(five.bigFiveLowest.uninsured)}. That is ${pts(discountOffPosted)} below the median posted rate.</li>
  <li>Lowest advertised 5-year fixed at the other ${five.othersCount} tracked lenders, ${UNINSURED}: ${formatPct(five.othersLowest.uninsured)}${bankGap != null ? `, ${pts(bankGap)} ${bankGap >= 0 ? "below" : "above"} the best Big Five rate` : ""}.</li>
  <li>Lowest advertised 5-year fixed, ${INSURED}: ${formatPct(five.bigFiveInsuredDiscounted ?? five.bigFiveLowest.insured)} at a Big Five bank and ${formatPct(five.othersLowest.insured)} elsewhere.</li>
  <li>Lowest advertised 5-year variable, ${UNINSURED}: ${formatPct(fiveV.bigFiveLowest.uninsured)} at a Big Five bank and ${formatPct(fiveV.othersLowest.uninsured)} elsewhere.</li>
  <li>${reportedLine}</li>
</ul>

<h2>Bank rates by term, ${UNINSURED}</h2>
<table>
  <thead><tr><th>Product</th><th>Big Five median posted (banks listing it)</th><th>Lowest Big Five advertised</th><th>Lowest other lender advertised</th><th>Big Five minus others (points)</th></tr></thead>
  <tbody>${termRows}</tbody>
</table>
<p class="mb-4">The last column is the lowest Big Five advertised rate minus the lowest advertised rate at any other tracked lender for the same product. A negative number means a Big Five bank has the lowest rate in the file for that product. A bank that only lists a posted rate for a term counts that posted rate as its advertised rate, which is why some Big Five lows sit close to the posted median. The posted median uses one rate per bank: the posted rate on that bank's lowest uninsured row, or on any row when no uninsured row has one, the same rule as the <a href="/mortgage-rate-history/">rate history</a>.</p>

<h2>${INSURED}</h2>
<table>
  <thead><tr><th>Product</th><th>Lowest Big Five advertised</th><th>Lowest other lender advertised</th></tr></thead>
  <tbody>${insuredRows}</tbody>
</table>
<p class="mb-4">Fewer banks publish a separate insured rate. "Posted only" means the only Big Five insured rate listed for that term is a bank's posted rate, with no insured discount shown. A dash means no lender in that group lists an insured rate for the product in this file. The <a href="/rates/insured/">insured</a> and <a href="/rates/uninsured/">uninsured</a> tables list every lender.</p>

<h2>The five banks' 5-year fixed shelf</h2>
<table>
  <thead><tr><th>Bank</th><th>Posted</th><th>Advertised, ${UNINSURED}</th><th>Advertised, ${INSURED}</th></tr></thead>
  <tbody>${bankRows}</tbody>
</table>
<p class="mb-4">"Not listed" means the bank's page did not show a separate insured 5-year fixed in this file. The posted rate matters even if you never pay it: big banks usually base the interest-rate differential penalty on posted rates, and a renewal letter can start near them. The <a href="/guides/posted-vs-discounted-mortgage-rates/">posted versus discounted guide</a> explains why, and the <a href="/guides/big-5-bank-mortgages-compared/">Big 5 bank guide</a> covers features other than the rate.</p>

<h2>What borrowers report at the Big Five</h2>
<p class="mb-4">${reportedLine}${belowAdvertised}${reportedVarLine} These are medians of rates self-reported by Canadian borrowers online and matched to one of the five banks, pooled across the banks. They are unverified and are not mortgage offers. Insured and uninsured reports are mixed together, and a median is shown only when there are at least ${PUBLIC_MIN_N} reports. The reported-rate file is dated ${formatLongDate(communityRates.asOf)}.</p>
<table>
  <thead><tr><th>Product</th><th>Pooled reported median, Big Five</th><th>N</th></tr></thead>
  <tbody>${pooledRows}</tbody>
</table>
<p class="mb-4">Bank-by-bank gaps between reported and posted rates are on the <a href="/reports/discount-by-bank/">discount by bank report</a>, which applies the same N rule to each bank.</p>

<h2>What the gap means for a payment</h2>
<p class="mb-4">On a ${formatCad(BANK_EXAMPLE_BALANCE)} balance over ${BANK_EXAMPLE_YEARS} years, with interest compounded semi-annually as on Canadian fixed mortgages, the monthly payment is:</p>
<ul class="mb-4">
  <li>${formatCad(pay.posted)} at the Big Five median posted 5-year fixed (${formatPct(five.postedMedian)}).</li>
  ${pay.reported != null ? `<li>${formatCad(pay.reported)} at the pooled reported Big Five median (${formatPct(pooledFive.median)}).</li>` : ""}
  <li>${formatCad(pay.bank)} at the lowest advertised Big Five rate, ${UNINSURED} (${formatPct(five.bigFiveLowest.uninsured)}).</li>
  ${pay.others != null ? `<li>${formatCad(pay.others)} at the lowest advertised rate at another tracked lender, ${UNINSURED} (${formatPct(five.othersLowest.uninsured)}).</li>` : ""}
</ul>
<p class="mb-4">The difference between the posted and lowest Big Five rates is ${formatCad((pay.posted as number) - (pay.bank as number))} a month${pay.others != null ? `, and the best Big Five rate costs ${formatCad((pay.bank as number) - pay.others)} a month more than the lowest elsewhere` : ""}. This is arithmetic on today's rates, not a forecast. Try your own balance in the <a href="/tools/mortgage-calculator/">mortgage calculator</a>.</p>

<h2>Posted rates and the market, week by week</h2>
<table>
  <thead><tr><th>Week starting</th><th>Big Five median 5-yr fixed posted</th><th>Lowest 5-yr fixed, ${UNINSURED}</th><th>Gap (points)</th></tr></thead>
  <tbody>${historyRows}</tbody>
</table>
<p class="mb-4">${historyLine} Each row is the latest stored snapshot in that week, from the <a href="/mortgage-rate-history/">weekly mortgage rate history</a>. The lowest rate covers every tracked lender, banks included. The daily line is on the <a href="/trends/">rate trends chart</a>.</p>

<h2>How to use this</h2>
<p class="mb-4">If your bank's offer is near its posted rate, it is well above what the same bank advertises. Ask for the advertised special first, then put it next to the <a href="/rates/5-year-fixed/">5-year fixed table</a>. The <a href="/guides/negotiate-mortgage-rate/">negotiation guide</a> and the <a href="/tools/renewal-offer-checker/">renewal offer checker</a> help with that conversation. This is general information, not financial or mortgage advice.</p>`;

  return {
    slug: BANK_RATES_SLUG,
    title,
    excerpt,
    content,
    date: BANK_RATES_PUBLISH_DATE,
    updatedDate,
    tags,
    readTime: readTime(content),
    dataDate,
    stale,
  };
}

/** Sanity: the generic posted rule agrees with the rate history's 5-year fixed median. */
export function historyPostedMedian(rows: readonly RateRow[]): number | null {
  return bigFivePostedMedian(rows).rate;
}
