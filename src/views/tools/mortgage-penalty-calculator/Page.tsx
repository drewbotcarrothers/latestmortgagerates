import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MortgagePenaltyCalculator from "@/components/MortgagePenaltyCalculator";
import HowToSchema from "@/components/HowToSchema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import CalculatorRelatedTools from "@/components/CalculatorRelatedTools";
import FAQSection from "@/components/FAQSection";
import CalculatorGuide from "@/components/CalculatorGuide";
import { penaltyGuide } from "@/content/toolExplainers";
import GuideCTA from "@/components/GuideCTA";
import AdUnit from "@/components/AdUnit";


export default function MortgagePenaltyPage({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <HowToSchema
        name="How to Calculate Mortgage Penalty"
        description="Calculate your mortgage penalty for breaking your mortgage contract early"
        totalTime="PT3M"
        steps={[
          {
            name: "Enter Mortgage Details",
            text: "Input your current mortgage balance, rate, and original amount.",
          },
          {
            name: "Select Rate Type",
            text: "Choose fixed or variable rate (affects penalty calculation).",
          },
          {
            name: "Enter Comparison Rate",
            text: "Input current posted rate for IRD calculation (fixed only).",
          },
          {
            name: "View Penalty",
            text: "See your estimated penalty and which calculation method applies.",
          },
        ]}
      />
      
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Tools", url: "/tools" },
          { name: "Mortgage Penalty Calculator" },
        ]}
      />
      
      <main className="min-h-screen bg-slate-50">
        <Header currentPage="tools" />

        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-teal-300 mb-4">
                <a href="/tools/" className="hover:text-white transition-colors">Tools</a>
                <span>/</span>
                <span>Penalty Calculator</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Mortgage Penalty Calculator</h1>
              <p className="text-xl text-slate-300">A closed mortgage penalty is the greater of three months’ interest on the balance and the interest-rate differential. This estimate uses those two formulas and keeps the larger one. It is not a payout statement from your lender.</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <MortgagePenaltyCalculator />
          <div className="mt-8 max-w-xl">
            <GuideCTA variant="compact" context="penalty" utmMedium="cta_compact" utmContent="tool_mortgage-penalty-calculator" />
          </div>
        </div>

        <CalculatorRelatedTools currentTool="/tools/mortgage-penalty-calculator" />

        <div className="max-w-4xl mx-auto px-4 pt-4">
          <AdUnit format="display" />
        </div>

        <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
          {children != null ? <div data-page-video>{children}</div> : null}
          <CalculatorGuide sections={penaltyGuide()} />
          <FAQSection
            faqs={[
              {
                question: "How is mortgage penalty calculated in Canada?",
                answer: "Canadian lenders calculate penalties using one of two methods: 3 months' interest or the Interest Rate Differential (IRD). You pay whichever is HIGHER. The IRD is the difference between your current rate and the rate the lender could charge today for the remaining term, multiplied by your balance and remaining term. Fixed-rate mortgages typically use IRD; variable-rate usually uses 3 months' interest.",
              },
              {
                question: "What's the difference between 3 months interest and IRD?",
                answer: "3 months' interest is interest on your outstanding balance for three months: (annual rate ÷ 12) × balance × 3. It is not 3 × your blended monthly payment, which also includes principal. IRD (Interest Rate Differential) is the difference between your contract rate and the lender's current comparable rate for your remaining term, multiplied by your mortgage balance and remaining time. Lenders charge the greater of the two. IRD penalties are often much higher than 3 months' interest when rates have fallen.",
              },
              {
                question: "Can I avoid paying a mortgage penalty?",
                answer: "Yes, in some situations: port your mortgage to a new property (same lender), blend and extend your rate, wait until your renewal date, or use prepayment privileges to reduce your balance before calculating the penalty. Some lenders also offer 'portable' mortgages that move with you. Always ask your lender about penalty-reduction options.",
              },
              {
                question: "Is it worth breaking my mortgage early?",
                answer: "It depends on your savings versus the penalty. Generally, if you can save more in interest over the remaining term than the penalty costs, it's worth it. For example, if your penalty is $5,000 but you'll save $8,000 in interest by switching to a lower rate, you come out ahead. Use our calculator to compare your exact numbers.",
              },
              {
                question: "Do all lenders charge the same penalties?",
                answer: "No, penalty calculations vary significantly between lenders. Some credit unions and monoline lenders use more favorable IRD formulas than big banks. Big banks often use 'posted rate' IRD calculations that result in much higher penalties. Always ask your lender for the exact penalty formula before signing. This can save you thousands if you need to break early.",
              },
            ]}
          />
        </div>

        <Footer />
      </main>
    </>
  );
}
