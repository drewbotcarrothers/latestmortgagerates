import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import EditorialByline from "@/components/EditorialByline";
import KeyTakeawaysTable from "@/components/KeyTakeawaysTable";
import RenewalWaveCohortTool from "@/components/RenewalWaveCohortTool";
import RenewalAlertTrigger from "@/components/RenewalAlertTrigger";
import FAQSection from "@/components/FAQSection";
import GuideCTA from "@/components/GuideCTA";
import AdUnit from "@/components/AdUnit";
import CalculatorRelatedTools from "@/components/CalculatorRelatedTools";
import { communityRates } from "@/lib/communityRates";
import { publishedRates, type PublishedRate } from "@/lib/publishedRates";
import { rateSnapshot } from "@/lib/rateSnapshot";
import { buildRenewalWaveCohorts } from "@/lib/renewalWaveTracker";
import { countsTowardUninsuredHeadline } from "@/lib/uninsuredHeadline";

const FAQS = [
  {
    question: "How big is Canada's 2026–2027 mortgage renewal wave?",
    answer:
      "Bank of Canada and CMHC analyses estimate roughly 60% of all outstanding Canadian mortgages are renewing across the 2025–2027 cycle, with 2026 and 2027 representing the final wave of ultra-low 2021–2022 5-year fixed mortgages resetting alongside 2023–2024 3-year fixed renewals.",
  },
  {
    question: "Who faces the biggest payment shock — and who actually gets payment relief?",
    answer:
      "Homeowners renewing off 2021–early 2022 5-year fixed rates (near 1.8%–2.3%) face the largest monthly payment increase (often +20% to +30% even after negotiating). By contrast, borrowers who took 3-year fixed mortgages in 2023–2024 around 5.2%–5.8% typically see lower monthly payments when renewing in 2026–2027.",
  },
  {
    question: "Why does switching lenders at renewal save so much right now?",
    answer:
      "Because OSFI eliminated the stress test on straight uninsured switches at maturity (as of November 2024), renewing borrowers with 20%+ equity can move to a lower-rate lender without re-qualifying at contract + 2%. Even if you prefer staying with your current bank, presenting a written competing quote routinely trims 0.50% to 1.50% off the initial renewal letter.",
  },
  {
    question: "Where can I test my own exact expiring rate and renewal letter?",
    answer:
      "Use our Renewal Payment Shock Calculator (/tools/renewal-payment-shock-calculator/) to plug in your exact expiring rate and amortization, then grade your lender's written renewal offer against recent Canadian borrower reports in the Renewal Offer Checker (/tools/renewal-offer-checker/).",
  },
];

export default function RenewalWaveTrackerPage({ buildDateIso }: { buildDateIso: string }) {
  const postedRate = Number((rateSnapshot.fixed.big5Posted?.rate ?? 6.09).toFixed(2));
  const reportedCell = communityRates.windows["30d"].products.find(
    (p) => p.termMonths === 60 && p.rateType === "fixed" && p.insured === "unknown",
  );
  const negotiatedRate = reportedCell ? Number(reportedCell.median.toFixed(2)) : 4.49;

  const bestUninsuredRow = (publishedRates as PublishedRate[])
    .filter(
      (r) =>
        r.term_months === 60 &&
        r.rate_type === "fixed" &&
        countsTowardUninsuredHeadline(r as Parameters<typeof countsTowardUninsuredHeadline>[0]),
    )
    .sort((a, b) => a.rate - b.rate)[0];
  const bestMarketRate = bestUninsuredRow ? Number(bestUninsuredRow.rate.toFixed(2)) : 4.29;

  const cohorts = buildRenewalWaveCohorts({
    balance: 450_000,
    remainingAmortizationYears: 20,
    renewalTermYears: 5,
    postedRate,
    negotiatedRate,
    bestMarketRate,
  });
  const pandemic = cohorts[0];
  const peak3yr = cohorts[2];
  const cad = (v: number) => `$${Math.round(Math.abs(v)).toLocaleString("en-CA")}`;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://latestmortgagerates.ca/" },
          { name: "Rate Data", url: "https://latestmortgagerates.ca/rate-data/" },
          { name: "2026–2027 Renewal Wave Tracker" },
        ]}
      />

      <main className="min-h-screen bg-slate-50">
        <Header currentPage="rates" />

        {/* Hero */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-3">
                Canadian Household Stress &amp; Renewal Data Tracker
              </p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                2026–2027 Canadian Mortgage Renewal Wave Tracker
              </h1>
              <p className="text-xl text-slate-300">
                Live cohort-by-cohort tracking of Canada&apos;s renewal wave — comparing what 2021–2022 pandemic fixed borrowers and 2023–2024 3-year renewers actually face using today&apos;s posted vs. borrower-reported rates.
              </p>
              <EditorialByline
                reviewedIso={buildDateIso}
                sources="Sources: Bank of Canada / CMHC renewal cycle context, daily audited lender shelves, and borrower-reported 30-day medians."
                tone="onDark"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
          <KeyTakeawaysTable
            heading="2026–2027 Canadian Renewal Wave: Live Stress Benchmarks ($450k Balance, 20-Yr Amort)"
            asOfLabel={rateSnapshot.asOfLabel}
            rows={[
              {
                metric: "2021–2022 5-Yr Fixed Renewer Shock (Negotiated)",
                value: `+${cad(pandemic.shock.negotiated.monthlyDelta)}/mo`,
                context: `Resetting from 2.09% to ${negotiatedRate.toFixed(2)}% borrower median (vs. +${cad(pandemic.shock.posted.monthlyDelta)}/mo at ${postedRate.toFixed(2)}% posted)`,
              },
              {
                metric: "5-Year Auto-Renewal Loyalty Tax Avoided",
                value: `${cad(pandemic.shock.bestMarket.termSavingsVsPosted)}`,
                context: `Switching to today's ${bestMarketRate.toFixed(2)}% market rate instead of auto-renewing at ${postedRate.toFixed(2)}% posted`,
              },
              {
                metric: "2023–2024 3-Yr Fixed Renewer Impact",
                value: `${peak3yr.shock.negotiated.monthlyDelta <= 0 ? "-" : "+"}${cad(peak3yr.shock.negotiated.monthlyDelta)}/mo`,
                context: `Peak-rate 3-yr fixed (~5.49%) renewers negotiating to ${negotiatedRate.toFixed(2)}% see real payment relief`,
              },
              {
                metric: "OSFI Straight-Switch Stress Test Rule",
                value: "Exempt at Renewal",
                context: "Uninsured borrowers switching lenders at maturity without raising balance/amortization skip the stress test",
              },
            ]}
          />

          <RenewalWaveCohortTool
            postedRate={postedRate}
            negotiatedRate={negotiatedRate}
            bestMarketRate={bestMarketRate}
            reportedN={reportedCell?.n ?? 0}
            asOfLabel={rateSnapshot.asOfLabel}
          />

          <RenewalAlertTrigger />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <section className="card-default p-6 space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  How to Protect Your Budget Through the Renewal Wave
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Headline averages hide a massive split inside Canada&apos;s housing market. While borrowers coming off 2021 and early-2022 sub-2.5% five-year fixed mortgages face the sharpest budget reset, millions of borrowers who chose 3-year fixed terms in 2023–2024 are renewing into <em>lower</em> rates than they signed.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Across every single cohort, the biggest controllable lever is refusing to sign an unnegotiated renewal letter. Put our live tools to work 120 days before maturity:
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="/tools/renewal-payment-shock-calculator/"
                    className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition"
                  >
                    Run Your Exact Payment Shock →
                  </a>
                  <a
                    href="/tools/renewal-offer-checker/"
                    className="px-4 py-2 rounded-lg border border-slate-300 hover:border-teal-600 text-slate-800 font-semibold text-sm transition"
                  >
                    Grade Your Renewal Letter
                  </a>
                  <a
                    href="/rates/renewal/"
                    className="px-4 py-2 rounded-lg border border-slate-300 hover:border-teal-600 text-slate-800 font-semibold text-sm transition"
                  >
                    Live Renewal Rates
                  </a>
                </div>
              </section>

              <FAQSection faqs={FAQS} title="Canadian Renewal Wave FAQs" />
            </div>

            <aside className="space-y-6">
              <GuideCTA variant="compact" context="renewal" utmMedium="cta_compact" utmContent="renewal_wave_tracker" />
              <div className="card-default p-6 space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Deep-Dive Guides &amp; Data</h2>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a href="/guides/2027-mortgage-renewal-wave/" className="text-teal-700 font-medium hover:underline">
                      → The 2027 Canadian Mortgage Renewal Wave Guide
                    </a>
                  </li>
                  <li>
                    <a href="/real-mortgage-rates/" className="text-teal-700 font-medium hover:underline">
                      → Real Borrower-Reported Mortgage Rates
                    </a>
                  </li>
                  <li>
                    <a href="/mortgage-market-drivers/" className="text-teal-700 font-medium hover:underline">
                      → BoC &amp; 5-Year Bond Market Drivers
                    </a>
                  </li>
                  <li>
                    <a href="/income-needed-to-buy-a-home-canada/" className="text-teal-700 font-medium hover:underline">
                      → Income Needed to Buy a Home (By City)
                    </a>
                  </li>
                </ul>
              </div>
              <AdUnit format="sidebar" />
            </aside>
          </div>

          <CalculatorRelatedTools />
        </div>

        <Footer />
      </main>
    </>
  );
}
