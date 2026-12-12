import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import ManulifeOneCalculator from "@/components/ManulifeOneCalculator";
import CalculatorRelatedTools from "@/components/CalculatorRelatedTools";
import GuideCTA from "@/components/GuideCTA";
import AdUnit from "@/components/AdUnit";
import FAQSection from "@/components/FAQSection";
import { publishedRates as ratesData } from "@/lib/publishedRates";
import { countsTowardUninsuredHeadline } from "@/lib/uninsuredHeadline";

interface RateRow {
  lender_slug: string;
  rate: number;
  term_months: number;
  rate_type: string;
  mortgage_type: string;
}

const MANULIFE_ONE_FAQS = [
  {
    question: "How does Manulife One calculate mortgage interest differently?",
    answer:
      "Manulife One merges your mortgage, chequing account, savings, and home equity line of credit into a single daily-interest balance. Every time your paycheque lands, your mortgage balance drops immediately for interest calculation until expenses are withdrawn — and any unspent monthly surplus permanently reduces principal without waiting for annual prepayment dates.",
  },
  {
    question: "Why is Manulife One's Base Rate higher than a 5-year fixed mortgage?",
    answer:
      "The Manulife One main account is an open, readvanceable variable facility priced off Manulife Bank Prime (Base Rate is Prime + 0.50%). Because you can pay off unlimited principal or re-borrow up to your credit limit with zero break penalty, the variable Base Rate sits higher than closed discounted 5-year fixed mortgages.",
  },
  {
    question: "Can Manulife One really beat a lower traditional fixed mortgage rate?",
    answer:
      "It beats a standard traditional mortgage when your household consistently generates positive monthly cash-flow surplus (spending less than you earn after mortgage costs) and leaves that surplus sitting in the account. However, as our third column shows, a highly disciplined borrower who manually prepays that exact same surplus onto a cheaper closed fixed mortgage can often pay even less interest — at the cost of less liquidity.",
  },
  {
    question: "Can I lock part of my Manulife One balance into a fixed rate?",
    answer:
      "Yes. Many borrowers use a hybrid setup: they lock 75% to 85% of their balance into a lower-rate fixed sub-account inside Manulife One for payment certainty, while keeping the remaining 15% to 25% in the open variable main account so their paycheques and cash-flow surplus steadily knock down the open balance.",
  },
  {
    question: "What are the biggest risks of a Manulife One account?",
    answer:
      "Re-borrowing discipline is the number-one risk. Because your paid-down equity remains instantly accessible by debit card or transfer, households that spend everything they earn — or dip back into equity for renovations and vehicles — end up paying a higher variable rate plus the monthly account fee without paying off their home faster.",
  },
];

export default function ManulifeOneCalculatorPage() {
  const bestUninsured5Yr = (ratesData as RateRow[])
    .filter((r) => r.term_months === 60 && r.rate_type === "fixed" && countsTowardUninsuredHeadline(r))
    .sort((a, b) => a.rate - b.rate)[0];

  const defaultTraditionalRate = bestUninsured5Yr ? Number(bestUninsured5Yr.rate.toFixed(2)) : 4.49;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://latestmortgagerates.ca/" },
          { name: "Tools", url: "https://latestmortgagerates.ca/tools/" },
          { name: "Manulife One Calculator" },
        ]}
      />

      <main className="min-h-screen bg-slate-50">
        <Header currentPage="tools" />

        {/* Hero Section */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-teal-300 text-sm mb-4">
                <a href="/tools/" className="hover:text-white transition-colors">
                  Tools
                </a>
                <span>/</span>
                <span>Manulife One Calculator</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Manulife One Calculator Canada
              </h1>
              <p className="text-xl text-slate-300">
                Compare an all-in-one Manulife One account against a traditional Canadian fixed mortgage — and against manually prepaying a fixed mortgage with the exact same monthly surplus.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Calculator */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <ManulifeOneCalculator defaultTraditionalRate={defaultTraditionalRate} defaultBaseRate={5.2} />
        </div>

        {/* Educational Deep-Dive & Sidebar */}
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <section className="card-default p-6 space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  How to Read Your Manulife One vs. Traditional Mortgage Results
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Most bank-sponsored Manulife One calculators compare an all-in-one account receiving your full cash-flow surplus against a traditional mortgage where you never make a single extra payment. That makes Manulife One look like magic — even when its variable Base Rate sits noticeably higher than a closed 5-year fixed mortgage.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Our calculator shows <strong>three columns side by side</strong> so you can see the true math:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600">
                  <li>
                    <strong>Manulife One (All-in-One):</strong> All after-tax paycheques sit directly against your balance, trimming daily interest immediately while keeping 100% liquidity and zero break penalty on the open variable portion.
                  </li>
                  <li>
                    <strong>Traditional Fixed (Standard Payments):</strong> Uses Canadian semi-annual compounding at today&apos;s lower closed fixed rate, assuming any leftover monthly cash sits in a separate chequing account.
                  </li>
                  <li>
                    <strong>Traditional Fixed + Prepay:</strong> Applies the exact same positive monthly cash-flow surplus directly as extra prepayments on the closed fixed mortgage — testing whether rate savings beat daily float.
                  </li>
                </ul>
              </section>

              <section className="card-default p-6 space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  When Manulife One Makes Sense (and When a Fixed Rate Wins)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-teal-50 border border-teal-100">
                    <h3 className="font-bold text-teal-900 mb-2">Manulife One fits best when:</h3>
                    <ul className="space-y-1.5 text-sm text-teal-900/90">
                      <li>• You generate at least $750–$1,500+/mo in consistent cash-flow surplus</li>
                      <li>• You earn variable commissions, annual bonuses, or self-employed income</li>
                      <li>• You value keeping emergency cash accessible inside home equity without breaking a mortgage</li>
                      <li>• You plan to lock most of your balance in a fixed sub-account and leave only your 3–5 year paydown target variable</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-100 border border-slate-200">
                    <h3 className="font-bold text-slate-900 mb-2">Traditional fixed fits best when:</h3>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      <li>• Your budget is tight with little unspent cash left each month</li>
                      <li>• Easy access to home equity would tempt extra discretionary spending</li>
                      <li>• You qualify for an insured (&lt;20% down) mortgage (Manulife One requires 20%+ equity)</li>
                      <li>• You prefer locking the lowest published fixed rate and automating bi-weekly prepayments</li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm text-slate-600">
                  Want to inspect Manulife&apos;s live fixed and variable rates or compare them directly against a Big 5 bank? Check our{" "}
                  <a href="/lenders/manulife/" className="text-teal-600 font-medium hover:underline">
                    Manulife Bank mortgage rates page
                  </a>{" "}
                  or our{" "}
                  <a href="/compare/manulife-vs-td/" className="text-teal-600 font-medium hover:underline">
                    Manulife vs. TD comparison
                  </a>
                  .
                </p>
              </section>

              <FAQSection faqs={MANULIFE_ONE_FAQS} title="Manulife One Calculator FAQs" />
            </div>

            <aside className="space-y-6">
              <GuideCTA variant="compact" utmMedium="cta_compact" utmContent="manulife_one_calc" />
              <div className="card-default p-6 space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Next Steps</h2>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a href="/lenders/manulife/" className="text-teal-600 font-medium hover:underline">
                      → Live Manulife Bank &amp; Manulife One Rates
                    </a>
                  </li>
                  <li>
                    <a href="/compare/manulife-vs-td/" className="text-teal-600 font-medium hover:underline">
                      → Manulife One vs. TD Home Equity FlexLine
                    </a>
                  </li>
                  <li>
                    <a href="/rates/uninsured/" className="text-teal-600 font-medium hover:underline">
                      → Best Uninsured (20%+ Down) Rates in Canada
                    </a>
                  </li>
                  <li>
                    <a href="/rates/refinance/" className="text-teal-600 font-medium hover:underline">
                      → Canadian Mortgage Refinance Rates
                    </a>
                  </li>
                </ul>
              </div>
              <AdUnit format="sidebar" />
            </aside>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pb-12">
          <CalculatorRelatedTools currentTool="/tools/manulife-one-calculator/" />
        </div>

        <Footer />
      </main>
    </>
  );
}
