import bocAnnouncements from "../../data/boc-announcements.json";
import { formatLongDate } from "./dataFormat";
import { buildMarketDriversSnapshot } from "./marketDrivers";
import { calculateMonthlyPaymentSemiAnnual } from "./mortgageMath";

export const BOC_JAN_2027_PREVIEW_SLUG = "bank-of-canada-january-2027-rate-decision-preview";

export interface DecisionScenarioRow {
  label: string;
  moveBps: number;
  policyRate: number;
  primeRate: number;
  variableRate: number;
  monthlyPayment: number;
  monthlyDeltaVsHold: number;
}

export function buildJan2027ScenarioRows(options: {
  policyRate: number;
  primeRate: number;
  baseVariableRate: number;
  balance?: number;
  amortizationYears?: number;
}): DecisionScenarioRow[] {
  const balance = options.balance ?? 500_000;
  const amortizationYears = options.amortizationYears ?? 25;
  const holdPayment = calculateMonthlyPaymentSemiAnnual(balance, options.baseVariableRate, amortizationYears);

  const scenarios = [
    { label: "25 bps Cut", moveBps: -25 },
    { label: "Hold (No Change)", moveBps: 0 },
    { label: "25 bps Hike", moveBps: 25 },
  ];

  return scenarios.map(({ label, moveBps }) => {
    const deltaPct = moveBps / 100;
    const variableRate = Number((options.baseVariableRate + deltaPct).toFixed(2));
    const monthlyPayment = calculateMonthlyPaymentSemiAnnual(balance, variableRate, amortizationYears);
    return {
      label,
      moveBps,
      policyRate: Number((options.policyRate + deltaPct).toFixed(2)),
      primeRate: Number((options.primeRate + deltaPct).toFixed(2)),
      variableRate,
      monthlyPayment: Math.round(monthlyPayment),
      monthlyDeltaVsHold: Math.round(monthlyPayment - holdPayment),
    };
  });
}

function cad(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-CA")}`;
}

function signedCad(delta: number): string {
  if (delta === 0) return "$0";
  return delta > 0 ? `+${cad(delta)}` : `−${cad(Math.abs(delta))}`;
}

function signedBps(bps: number | null): string {
  if (bps == null) return "N/A";
  if (bps === 0) return "0 bps";
  return bps > 0 ? `+${bps} bps` : `${bps} bps`;
}

export function bocJan2027PreviewPost() {
  const snap = buildMarketDriversSnapshot();
  const baseVariable = snap.lowestVariable5?.rate ?? Number((snap.primeRate - 0.8).toFixed(2));
  const baseVariableLender = snap.lowestVariable5?.lender ?? "the lowest advertised 5-year variable quote";
  const scenarios = buildJan2027ScenarioRows({
    policyRate: snap.bocPolicyRate,
    primeRate: snap.primeRate,
    baseVariableRate: baseVariable,
    balance: 500_000,
    amortizationYears: 25,
  });

  const fixedInsuredLine = snap.lowestFixed5Insured
    ? `${snap.lowestFixed5Insured.rate.toFixed(2)}% (${snap.lowestFixed5Insured.lender})`
    : "see live 5-year fixed table";
  const fixedUninsuredLine = snap.lowestFixed5Uninsured
    ? `${snap.lowestFixed5Uninsured.rate.toFixed(2)}% (${snap.lowestFixed5Uninsured.lender})`
    : "see live uninsured table";
  const variableLine = `${baseVariable.toFixed(2)}% (${baseVariableLender})`;
  const bondDateLabel = formatLongDate(snap.latestBond.date);

  const scenarioTableRows = scenarios
    .map(
      (row) => `<tr>
      <td class="px-4 py-3 font-medium text-slate-900">${row.label}</td>
      <td class="px-4 py-3">${row.policyRate.toFixed(2)}%</td>
      <td class="px-4 py-3">${row.primeRate.toFixed(2)}%</td>
      <td class="px-4 py-3">${row.variableRate.toFixed(2)}%</td>
      <td class="px-4 py-3 font-semibold">${cad(row.monthlyPayment)}/mo</td>
      <td class="px-4 py-3 font-medium ${row.monthlyDeltaVsHold > 0 ? "text-rose-700" : row.monthlyDeltaVsHold < 0 ? "text-emerald-700" : "text-slate-600"}">${signedCad(row.monthlyDeltaVsHold)}/mo</td>
    </tr>`,
    )
    .join("\n");

  const scheduleRows = bocAnnouncements.year2027
    .map(
      (item) => `<tr>
      <td class="px-4 py-2.5 font-medium text-slate-900">${formatLongDate(item.date)}</td>
      <td class="px-4 py-2.5">${item.monetaryPolicyReport ? "Rate decision + Monetary Policy Report" : "Rate decision"}</td>
    </tr>`,
    )
    .join("\n");

  const content = `<p class="mb-4">The Bank of Canada delivers its first interest rate announcement of 2027 on <strong>Wednesday, January 27, 2027 at 9:45 a.m. ET</strong>, alongside a fresh quarterly Monetary Policy Report (MPR). Heading into the meeting, the overnight target sits at <strong>${snap.bocPolicyRate.toFixed(2)}%</strong> and big-bank prime is <strong>${snap.primeRate.toFixed(2)}%</strong> following back-to-back 25-basis-point hikes on October 28 and December 9, 2026.</p>

<p class="mb-4 text-sm text-slate-600">Data snapshot as of <strong>${snap.asOfLabel}</strong>. Live bond yields come from Bank of Canada Valet series <code>BD.CDN.5YR.DQ.YLD</code> (through ${bondDateLabel}), and advertised mortgage quotes come from our daily Canadian lender rate file. This preview explains how each outcome prices into Canadian mortgages — it is not a forecast or financial advice.</p>

<div class="my-6 rounded-xl border border-teal-200 bg-teal-50/70 p-5">
  <h2 class="text-lg font-bold text-slate-900 mb-3">Pre-Decision Market Snapshot (${snap.asOfLabel})</h2>
  <ul class="space-y-1.5 text-sm text-slate-800">
    <li><strong>Bank of Canada Overnight Rate:</strong> ${snap.bocPolicyRate.toFixed(2)}% (Bank Rate ${(snap.bocPolicyRate + 0.25).toFixed(2)}%, Deposit Rate ${(snap.bocPolicyRate - 0.05).toFixed(2)}%)</li>
    <li><strong>Big-Bank Prime Rate:</strong> ${snap.primeRate.toFixed(2)}% (consensus policy + 2.20%; TD uses a separate mortgage prime)</li>
    <li><strong>5-Year GoC Bond Yield:</strong> ${snap.latestBond.yield.toFixed(2)}% as of ${bondDateLabel} (30-day change: ${signedBps(snap.bondChange30dBps)}; 90-day range: ${snap.bond90dLow.toFixed(2)}%–${snap.bond90dHigh.toFixed(2)}%)</li>
    <li><strong>Lowest Advertised 5-Year Fixed:</strong> ${fixedInsuredLine} insured / ${fixedUninsuredLine} uninsured</li>
    <li><strong>Lowest Advertised 5-Year Variable:</strong> ${variableLine}</li>
  </ul>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">What Happens to a $500,000 Variable Mortgage Under Each Scenario?</h2>

<p class="mb-4">Variable-rate and adjustable-rate mortgages move directly with lender prime — typically within one to two business days of a Bank of Canada move. Using Canadian semi-annual compounding on a <strong>$500,000 mortgage over a 25-year amortization</strong> starting from today's lowest advertised 5-year variable rate (${baseVariable.toFixed(2)}% at ${baseVariableLender}), here is the exact monthly payment sensitivity across a 25 bps cut, a hold, or a third consecutive 25 bps hike:</p>

<div class="overflow-x-auto my-6 rounded-xl border border-slate-200">
  <table class="min-w-full text-sm text-left">
    <thead class="bg-slate-100 text-slate-700">
      <tr>
        <th class="px-4 py-3 font-semibold">Jan 27 Scenario</th>
        <th class="px-4 py-3 font-semibold">BoC Target</th>
        <th class="px-4 py-3 font-semibold">Big-Bank Prime</th>
        <th class="px-4 py-3 font-semibold">5-Yr Variable</th>
        <th class="px-4 py-3 font-semibold">Monthly Payment</th>
        <th class="px-4 py-3 font-semibold">Change vs. Hold</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      ${scenarioTableRows}
    </tbody>
  </table>
</div>

<p class="mb-4">Every 25-basis-point move shifts an adjustable payment by roughly <strong>$65 to $70 per month</strong> on a $500,000 balance (about $13–$14 per $100,000 borrowed). If you hold a <strong>fixed-payment variable mortgage</strong> (such as those offered by RBC, TD, BMO, or CIBC), your monthly draft stays unchanged on a 25 bps hike — instead, a larger share of each payment goes to interest and your remaining amortization lengthens unless you cross your contract's trigger rate. See our <a href="/guides/bank-of-canada-rate-and-your-mortgage/" class="text-teal-600 hover:underline font-medium">Bank of Canada rate &amp; trigger rate guide</a> for the exact math.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Why Fixed Mortgage Rates Are Watching the Bond Market and MPR</h2>

<p class="mb-4">Fixed mortgage rates do not wait for 9:45 a.m. ET on January 27. Canadian lenders price 3-year and 5-year fixed mortgages off Government of Canada bond yields plus a funding spread. Right now, the 5-year GoC bond yield sits at <strong>${snap.latestBond.yield.toFixed(2)}%</strong> (${signedBps(snap.bondChange30dBps)} over the past 30 days), which our <a href="/mortgage-market-drivers/" class="text-teal-600 hover:underline font-medium">Mortgage Market Drivers dashboard</a> currently flags as <strong>${snap.fixedPressureSignal.label}</strong>.</p>

<p class="mb-4">Because January 27 includes a full <strong>Monetary Policy Report</strong> with updated inflation and GDP projections, fixed rates can move even if the Bank holds at ${snap.bocPolicyRate.toFixed(2)}%. A hawkish MPR that signals higher-for-longer policy rates can push 5-year bond yields up and nudge lenders to lift fixed specials within days; a softer inflation outlook can pull yields lower and open room for fixed-rate discounts before spring.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">3 Concrete Moves Before January 27 If You Renew or Buy in Early 2027</h2>

<ol class="list-decimal pl-6 space-y-3 mb-6 text-slate-700">
  <li><strong>Lock a 120-day fixed rate hold now:</strong> Most major lenders and brokers offer 90- to 120-day rate holds on fixed quotes (BMO offers up to 130 days). A hold caps your upside if bond yields spike after the MPR, while a float-down lets you capture lower fixed pricing if yields fall before closing. Compare live offers on our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed</a> and <a href="/rates/variable/" class="text-teal-600 hover:underline font-medium">variable rate hubs</a>.</li>
  <li><strong>Benchmark your renewal letter before accepting:</strong> Roughly 60% of Canadian mortgages are cycling through the 2025–2027 renewal wave, and borrowers renewing off 2022 pandemic-era fixed rates still face significant payment increases. Check your renewal cohort in our <a href="/mortgage-renewal-wave-tracker/" class="text-teal-600 hover:underline font-medium">2026–2027 Renewal Wave Tracker</a>, model your exact jump in the <a href="/tools/renewal-payment-shock-calculator/" class="text-teal-600 hover:underline font-medium">Renewal Payment Shock Calculator</a>, and grade your lender's offer in the <a href="/tools/renewal-offer-checker/" class="text-teal-600 hover:underline font-medium">Renewal Offer Checker</a>.</li>
  <li><strong>Stress-test a +25 to +50 bps buffer if choosing variable:</strong> After two late-2026 hikes, compare whether the current variable-to-fixed spread gives you enough cushion if prime moves from ${snap.primeRate.toFixed(2)}% to ${(snap.primeRate + 0.25).toFixed(2)}% or ${(snap.primeRate + 0.5).toFixed(2)}%. Track live lender prime rates and historical steps on our <a href="/prime-rate/" class="text-teal-600 hover:underline font-medium">Canada Prime Rate tracker</a>.</li>
</ol>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Full 2027 Bank of Canada Rate Announcement Schedule</h2>

<p class="mb-4">All eight scheduled 2027 announcements are released at 9:45 a.m. ET:</p>

<div class="overflow-x-auto my-6 rounded-xl border border-slate-200">
  <table class="min-w-full text-sm text-left">
    <thead class="bg-slate-100 text-slate-700">
      <tr>
        <th class="px-4 py-2.5 font-semibold">2027 Date</th>
        <th class="px-4 py-2.5 font-semibold">Scheduled Release</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 bg-white">
      ${scheduleRows}
    </tbody>
  </table>
</div>

<p class="mb-4 text-sm text-slate-600">We will update our <a href="/prime-rate/" class="text-teal-600 hover:underline font-medium">prime rate tracker</a>, <a href="/mortgage-market-drivers/" class="text-teal-600 hover:underline font-medium">bond yield spread dashboard</a>, and daily lender rate tables immediately following the January 27 announcement.</p>`;

  return {
    slug: BOC_JAN_2027_PREVIEW_SLUG,
    title: "Bank of Canada January 27, 2027 Rate Decision Preview: Bond Yields, Prime & Renewal Math",
    excerpt: `Heading into the January 27, 2027 Bank of Canada decision and Monetary Policy Report with the overnight rate at ${snap.bocPolicyRate.toFixed(2)}% (prime ${snap.primeRate.toFixed(2)}%) and 5-year GoC bond yields at ${snap.latestBond.yield.toFixed(2)}%, here is the exact $500k payment impact for a cut, hold, or hike.`,
    content,
    author: "Andrew",
    authorTitle: "Editor, Latest Mortgage Rates",
    date: "2027-01-01",
    updatedDate: snap.latestBond.date,
    category: "news" as const,
    tags: [
      "Bank of Canada",
      "January 2027 rate decision",
      "prime rate",
      "5-year bond yield",
      "mortgage renewals",
    ],
    readTime: 5,
    featured: true,
    image: "/og-image.png",
  };
}
