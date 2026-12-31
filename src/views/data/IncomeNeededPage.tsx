import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import EditorialByline, { RATE_HUB_SOURCES } from "@/components/EditorialByline";
import IncomeNeededTool from "@/components/IncomeNeededTool";
import KeyTakeawaysTable from "@/components/KeyTakeawaysTable";
import FAQSection from "@/components/FAQSection";
import GuideCTA from "@/components/GuideCTA";
import AdUnit from "@/components/AdUnit";
import CalculatorRelatedTools from "@/components/CalculatorRelatedTools";
import { buildCityIncomeTable } from "@/lib/incomeNeeded";
import { publishedRates, type PublishedRate } from "@/lib/publishedRates";
import { rateSnapshot } from "@/lib/rateSnapshot";
import { countsTowardUninsuredHeadline } from "@/lib/uninsuredHeadline";

function lowestRate(predicate: (r: PublishedRate) => boolean, fallback: number): number {
  const row = publishedRates
    .filter((r) => typeof r.rate === "number" && r.rate > 0 && predicate(r))
    .sort((a, b) => a.rate - b.rate)[0];
  return row ? Number(row.rate.toFixed(2)) : fallback;
}

const FAQS = [
  {
    question: "How is the minimum income needed to buy a home in Canada calculated?",
    answer:
      "Canadian federally regulated lenders apply the OSFI B-20 mortgage stress test: you must qualify at the higher of 5.25% or your contract rate plus 2.00%, while keeping your Gross Debt Service (GDS) ratio (qualifying mortgage payment + property taxes + heating) at or below 39% of gross household income — assuming zero other monthly debts.",
  },
  {
    question: "Does putting 20% down lower the income needed to qualify?",
    answer:
      "Yes. Putting 20% down eliminates CMHC mortgage default insurance premiums (up to 4.00% of the loan), shrinks your starting principal, and unlocks 30-year amortizations for any buyer — which significantly lowers the qualifying monthly payment even when uninsured rates sit slightly above insured rates.",
  },
  {
    question: "How much does a 0.50% drop in mortgage rates reduce the required income?",
    answer:
      "Use the '-0.50%' toggle in the table above to see the exact impact per city. On a $1,000,000 home with 20% down, every 0.50% reduction in the 5-year fixed contract rate reduces the stress-test qualifying rate by 0.50% as well, cutting required gross household income by roughly $6,000 to $8,500 per year.",
  },
  {
    question: "Are the home prices in this table live MLS sale prices?",
    answer:
      "No — as stated in our editorial policy, LatestMortgageRates.ca audits live lender mortgage rates rather than scraping copyrighted MLS board data. The table pairs our daily audited mortgage rates with clearly labelled illustrative benchmark prices per city, and includes a custom home-price input so you can test any exact listing price.",
  },
  {
    question: "What if I have car payments, student loans, or credit card debt?",
    answer:
      "Lenders also check your Total Debt Service (TDS) ratio, capped at 44% of gross income (housing costs plus all other debt payments). If your non-mortgage debts exceed 5% of gross income, you will need more income than the zero-debt GDS figure shown here. Test your exact debts in our Affordability Calculator.",
  },
];

export default function IncomeNeededPage({ buildDateIso }: { buildDateIso: string }) {
  const liveInsured = lowestRate(
    (r) => r.term_months === 60 && r.rate_type === "fixed" && r.mortgage_type === "insured",
    4.19,
  );
  const liveUninsured = lowestRate(
    (r) =>
      r.term_months === 60 &&
      r.rate_type === "fixed" &&
      countsTowardUninsuredHeadline(r as Parameters<typeof countsTowardUninsuredHeadline>[0]),
    4.49,
  );

  const baseline = buildCityIncomeTable({
    contractRate: liveUninsured,
    downPaymentMode: "twenty_percent",
    amortizationYears: 25,
  }).sort((a, b) => b.minimumAnnualIncome - a.minimumAnnualIncome);

  const cad = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;
  const topCity = baseline[0];
  const lowCity = baseline[baseline.length - 1];
  const toronto = baseline.find((r) => r.city.slug === "toronto") ?? topCity;
  const calgary = baseline.find((r) => r.city.slug === "calgary") ?? lowCity;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://latestmortgagerates.ca/" },
          { name: "Income Needed to Buy a Home in Canada" },
        ]}
      />

      <main className="min-h-screen bg-slate-50">
        <Header currentPage="rates" />

        {/* Hero */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-3">
                Canadian Housing Affordability Study · OSFI B-20 Stress Test
              </p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Income Needed to Buy a Home in Canada (By City)
              </h1>
              <p className="text-xl text-slate-300">
                Live gross household income required to pass Canada&apos;s federal mortgage stress test across 15 major cities — updated daily using today&apos;s lowest audited 5-year fixed rates.
              </p>
              <EditorialByline
                reviewedIso={buildDateIso}
                sources={RATE_HUB_SOURCES}
                tone="onDark"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
          <KeyTakeawaysTable
            heading="Canadian Homebuyer Qualifying Income: Key Takeaways (20% Down, 25-Yr Amort)"
            asOfLabel={rateSnapshot.asOfLabel}
            rows={[
              {
                metric: "Live 5-Yr Fixed Rate Used (Uninsured / Insured)",
                value: `${liveUninsured.toFixed(2)}% / ${liveInsured.toFixed(2)}%`,
                context: `Stress-tested at ${(liveUninsured + 2).toFixed(2)}% / ${(liveInsured + 2).toFixed(2)}% under OSFI B-20`,
              },
              {
                metric: `Highest Income Market (${topCity.city.name})`,
                value: `${cad(topCity.minimumAnnualIncome)}/yr`,
                context: `Illustrative ${cad(topCity.homePrice)} benchmark home, 39% GDS ceiling`,
              },
              {
                metric: `Toronto / Calgary Benchmark Income`,
                value: `${cad(toronto.minimumAnnualIncome)} / ${cad(calgary.minimumAnnualIncome)}`,
                context: `Toronto (${cad(toronto.homePrice)}) vs. Calgary (${cad(calgary.homePrice)})`,
              },
              {
                metric: `Most Accessible Major Market (${lowCity.city.name})`,
                value: `${cad(lowCity.minimumAnnualIncome)}/yr`,
                context: `Illustrative ${cad(lowCity.homePrice)} benchmark home, zero other monthly debt`,
              },
            ]}
          />

          <IncomeNeededTool
            liveInsuredRate={liveInsured}
            liveUninsuredRate={liveUninsured}
            asOfLabel={rateSnapshot.asOfLabel}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <section className="card-default p-6 space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  Methodology: How Mortgage Rates Drive Canadian Housing Affordability
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  In Canada, homebuyers do not qualify at the advertised mortgage rate alone. Under OSFI Guideline B-20, federally regulated banks must qualify borrowers at the <strong>stress-test rate</strong> — whichever is higher of <strong>5.25%</strong> or your contract rate plus <strong>2.00%</strong> — using Canadian semi-annual compounding.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Every row in this study pairs today&apos;s live lowest audited 5-year fixed rate with each city&apos;s illustrative benchmark home price, municipal property tax estimate, and a $150/month heating allowance, then divides total qualifying monthly housing cost by the standard <strong>39% Gross Debt Service (GDS)</strong> limit to find minimum gross household income.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="/tools/affordability-calculator/"
                    className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition"
                  >
                    Run Full Affordability Calculator →
                  </a>
                  <a
                    href="/tools/stress-test-qualifier/"
                    className="px-4 py-2 rounded-lg border border-slate-300 hover:border-teal-600 text-slate-800 font-semibold text-sm transition"
                  >
                    Check Your GDS / TDS Stress Test
                  </a>
                  <a
                    href="/mortgage-market-drivers/"
                    className="px-4 py-2 rounded-lg border border-slate-300 hover:border-teal-600 text-slate-800 font-semibold text-sm transition"
                  >
                    See What&apos;s Moving Rates Today
                  </a>
                </div>
              </section>

              <FAQSection faqs={FAQS} title="Canadian Homebuyer Income FAQs" />
            </div>

            <aside className="space-y-6">
              <GuideCTA variant="compact" utmMedium="cta_compact" utmContent="income_needed_study" />
              <div className="card-default p-6 space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Related Market Data</h2>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a href="/mortgage-market-drivers/" className="text-teal-700 font-medium hover:underline">
                      → Mortgage Market Drivers (BoC &amp; 5-Yr Bond Yields)
                    </a>
                  </li>
                  <li>
                    <a href="/mortgage-renewal-wave-tracker/" className="text-teal-700 font-medium hover:underline">
                      → 2026–2027 Renewal Wave &amp; Stress Tracker
                    </a>
                  </li>
                  <li>
                    <a href="/tools/land-transfer-tax-calculator/" className="text-teal-700 font-medium hover:underline">
                      → Provincial Land Transfer Tax Calculator
                    </a>
                  </li>
                  <li>
                    <a href="/press/" className="text-teal-700 font-medium hover:underline">
                      → Press &amp; Open Data Citations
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
