import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import RenewalShockCalculator from "@/components/RenewalShockCalculator";
import CalculatorRelatedTools from "@/components/CalculatorRelatedTools";
import GuideCTA from "@/components/GuideCTA";
import AdUnit from "@/components/AdUnit";
import FAQSection from "@/components/FAQSection";
import RenewalAlertTrigger from "@/components/RenewalAlertTrigger";
import { communityRates } from "@/lib/communityRates";
import { publishedRates as ratesData } from "@/lib/publishedRates";
import { rateSnapshot } from "@/lib/rateSnapshot";
import { countsTowardUninsuredHeadline } from "@/lib/uninsuredHeadline";

interface RateRow {
  rate: number;
  term_months: number;
  rate_type: string;
  mortgage_type: string;
  lender_slug?: string;
}

const SHOCK_FAQS = [
  {
    question: "How much will my Canadian mortgage payment jump at renewal in 2026–2027?",
    answer:
      "Homeowners renewing off 2021–2022 pandemic fixed rates (roughly 1.8% to 2.5%) onto current mid-4% negotiated rates typically see monthly payments rise by 15% to 30% on the same remaining amortization — though auto-renewing at a Big 5 posted rate can push that jump above 40%.",
  },
  {
    question: "Do I have to pass the mortgage stress test if I switch lenders at renewal?",
    answer:
      "No — as of November 21, 2024, OSFI removed the federal stress test requirement for straight uninsured mortgage switches at renewal, provided you keep the same loan balance and remaining amortization. Refinancing to borrow extra equity or extend amortization to 30 years still requires re-qualifying under the stress test.",
  },
  {
    question: "What is the 'auto-renewal loyalty tax'?",
    answer:
      "Many Canadian lenders mail initial renewal letters priced close to their posted or weakly discounted shelf rates, counting on convenience. Comparing your renewal letter against borrower-reported negotiated medians and competing broker offers commonly saves 0.50% to 1.50% — thousands of dollars over a single 5-year term.",
  },
  {
    question: "How early should I start shopping my mortgage renewal?",
    answer:
      "Start 120 days (4 months) before your maturity date. That lets you lock a competing rate hold with a broker or rival bank, watch for any drops before closing, and give your current lender a concrete written quote to match.",
  },
  {
    question: "Does extending my amortization back to 30 years make sense to soften payment shock?",
    answer:
      "Re-amortizing lowers monthly cash outflow immediately, which can protect tight household budgets, but it requires a formal refinance (legal/appraisal costs plus the stress test) and increases total interest paid. Always compare switching for a lower rate on your current amortization first.",
  },
];

export default function RenewalPaymentShockPage() {
  const postedMedian = rateSnapshot.fixed.big5Posted?.rate ?? 6.09;
  const reportedCell = communityRates.windows["30d"].products.find(
    (p) => p.termMonths === 60 && p.rateType === "fixed" && p.insured === "unknown"
  );
  const negotiatedMedian = reportedCell ? Number(reportedCell.median.toFixed(2)) : 4.49;
  const bestUninsured5Yr = (ratesData as RateRow[])
    .filter((r) => r.term_months === 60 && r.rate_type === "fixed" && countsTowardUninsuredHeadline(r))
    .sort((a, b) => a.rate - b.rate)[0];
  const bestMarketRate = bestUninsured5Yr ? Number(bestUninsured5Yr.rate.toFixed(2)) : 4.29;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://latestmortgagerates.ca/" },
          { name: "Tools", url: "https://latestmortgagerates.ca/tools/" },
          { name: "Renewal Payment Shock Calculator" },
        ]}
      />

      <main className="min-h-screen bg-slate-50">
        <Header currentPage="tools" />

        {/* Hero */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-teal-300 text-sm mb-4">
                <a href="/tools/" className="hover:text-white transition-colors">
                  Tools
                </a>
                <span>/</span>
                <span>Renewal Payment Shock Calculator</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                2026–2027 Mortgage Renewal Payment Shock Calculator
              </h1>
              <p className="text-xl text-slate-300">
                Renewing off a 2021–2022 low fixed rate? See your exact Canadian monthly payment jump under auto-renewal posted rates, real borrower-reported negotiated rates, and today&apos;s best switch rates.
              </p>
            </div>
          </div>
        </div>

        {/* Calculator */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <RenewalShockCalculator
            defaultPostedRate={Number(postedMedian.toFixed(2))}
            defaultNegotiatedRate={negotiatedMedian}
            defaultBestMarketRate={bestMarketRate}
            reportedSampleN={reportedCell?.n ?? 0}
          />
        </div>

        {/* Deep-Dive & Sidebar */}
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <section className="card-default p-6 space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  Why Canada&apos;s 2026–2027 Renewal Wave Hits Harder If You Auto-Renew
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  More than a million Canadian households who locked ultra-low 5-year fixed mortgages in 2021 and early 2022 are renewing into a much higher rate environment. While you cannot change where Bank of Canada policy rates and 5-year Government of Canada bond yields sit on your maturity date, you have complete control over <strong>which rate tier you sign</strong>.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Our daily audit of Big 5 bank posted shelves versus real borrower-reported renewal rates shows a persistent gap between initial bank renewal letters and competitive switch pricing. Because OSFI removed the stress test on straight uninsured switches at renewal, borrowers with 20%+ equity now have more leverage than ever to make their existing lender compete.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600">
                  <li>
                    <strong>Step 1 (120 days out):</strong> Lock a written competing rate hold using our{" "}
                    <a href="/rates/renewal/" className="text-teal-600 font-medium hover:underline">
                      live renewal rates hub
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Step 2 (60–90 days out):</strong> Grade your current bank&apos;s renewal letter in the{" "}
                    <a href="/tools/renewal-offer-checker/" className="text-teal-600 font-medium hover:underline">
                      Renewal Offer Checker
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Step 3 (30–45 days out):</strong> Send your competing written quote to your lender&apos;s retention desk — or switch penalty-free at maturity.
                  </li>
                </ul>
              </section>

              <RenewalAlertTrigger />

              <FAQSection faqs={SHOCK_FAQS} title="Renewal Payment Shock FAQs" />
            </div>

            <aside className="space-y-6">
              <GuideCTA variant="compact" context="renewal" utmMedium="cta_compact" utmContent="tool_renewal_shock" />
              <div className="card-default p-6 space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Related Renewal Tools</h2>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a href="/tools/renewal-offer-checker/" className="text-teal-600 font-medium hover:underline">
                      → Renewal Offer Checker (Grade Your Letter)
                    </a>
                  </li>
                  <li>
                    <a href="/guides/2027-mortgage-renewal-wave/" className="text-teal-600 font-medium hover:underline">
                      → The 2027 Canadian Mortgage Renewal Wave
                    </a>
                  </li>
                  <li>
                    <a href="/guides/switching-mortgage-lenders-at-renewal/" className="text-teal-600 font-medium hover:underline">
                      → Switching Mortgage Lenders at Renewal
                    </a>
                  </li>
                  <li>
                    <a href="/real-mortgage-rates/" className="text-teal-600 font-medium hover:underline">
                      → Real Borrower-Reported Mortgage Rates
                    </a>
                  </li>
                </ul>
              </div>
              <AdUnit format="sidebar" />
            </aside>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pb-12">
          <CalculatorRelatedTools currentTool="/tools/renewal-payment-shock-calculator/" />
        </div>

        <Footer />
      </main>
    </>
  );
}
