import type { ReactNode } from "react";
import { lenderCountLabel } from "@/lib/lenderCount";
import { INSURED_SHORT_LABEL, UNINSURED_SHORT_LABEL } from "@/lib/mortgageTypeCopy";

interface FooterProps {
  showDisclaimer?: boolean;
  utilitySlot?: ReactNode;
  lenderExtrasSlot?: ReactNode;
  comparisonsSlot?: ReactNode;
  directoryNotesSlot?: ReactNode;
}

const YouTubeIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.8zM9.75 15.57V8.43L15.84 12l-6.09 3.57z" />
  </svg>
);

/** Sibling portfolio sites. This site is omitted so the footer does not link to itself. */
const portfolioSites = [
  { href: "https://canadianoptimizer.com/", label: "Canadian Optimizer" },
  { href: "https://canadiancreditcardfinder.com/", label: "Canadian Credit Card Finder" },
  { href: "https://canadiandatainsights.com/", label: "Canadian Data Insights" },
  { href: "https://makemoneyoptimizer.com/", label: "Make Money Optimizer" },
  { href: "https://savingoptimizer.com/", label: "Saving Optimizer" },
  { href: "https://aitoolsoptimizer.com/", label: "AI Tools Optimizer" },
  { href: "https://stocksummarizer.com/", label: "Stock Summarizer" },
] as const;

const youtubeChannel = {
  href: "https://www.youtube.com/@LatestMortgageRates",
  label: "YouTube",
} as const;

const unifiedRateLinks = [
  { href: "/rates/5-year-fixed/", label: "5-Year Fixed Rates" },
  { href: "/rates/3-year-fixed/", label: "3-Year Fixed Rates" },
  { href: "/rates/variable/", label: "Variable Mortgage Rates" },
  { href: "/rates/insured/", label: INSURED_SHORT_LABEL },
  { href: "/rates/uninsured/", label: UNINSURED_SHORT_LABEL },
  { href: "/rates/renewal/", label: "Mortgage Renewal Rates" },
  { href: "/rates/refinance/", label: "Refinance Rates" },
  { href: "/rates/ontario/", label: "Ontario Mortgage Rates" },
  { href: "/rates/bc/", label: "BC Mortgage Rates" },
  { href: "/rates/alberta/", label: "Alberta Mortgage Rates" },
  { href: "/rates/quebec/", label: "Quebec Mortgage Rates" },
] as const;

const unifiedLenderLinks = [
  { href: "/lenders/rbc/", label: "RBC Royal Bank" },
  { href: "/lenders/td/", label: "TD Bank" },
  { href: "/lenders/scotiabank/", label: "Scotiabank" },
  { href: "/lenders/bmo/", label: "BMO" },
  { href: "/lenders/cibc/", label: "CIBC" },
  { href: "/lenders/truenorth/", label: "True North Mortgage" },
] as const;

const defaultExtraLenderLinks = [
  { href: "/lenders/simplii/", label: "Simplii" },
  { href: "/lenders/nesto/", label: "nesto" },
  { href: "/lenders/cmls/", label: "CMLS" },
  { href: "/lenders/wealthsimple/", label: "Wealthsimple" },
] as const;

const defaultLenderComparisons = [
  { href: "/compare/td-vs-rbc/", label: "TD vs RBC" },
  { href: "/compare/bmo-vs-cibc/", label: "BMO vs CIBC" },
  { href: "/compare/wealthsimple-vs-td/", label: "Wealthsimple vs TD" },
  { href: "/compare/nesto-vs-wealthsimple/", label: "nesto vs Wealthsimple" },
] as const;

export default function Footer({
  showDisclaimer = true,
  utilitySlot,
  lenderExtrasSlot,
  comparisonsSlot,
  directoryNotesSlot,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const colHeadingClass = "text-xs font-semibold uppercase tracking-[0.08em] text-slate-500";
  const colLinkClass = "text-slate-700 transition hover:text-teal-800 hover:underline";

  return (
    <footer className="border-t border-slate-300/80 bg-slate-200/75 text-slate-700">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Header Row: Brand, trust summary, and quick utilities */}
        <div className="flex flex-col gap-5 border-b border-slate-300/80 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3.5">
            <img
              src="/logo.png"
              alt="Latest Mortgage Rates Canada"
              width={42}
              height={42}
              loading="lazy"
              className="mt-0.5 rounded-lg"
            />
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a href="/" className="text-base font-bold tracking-tight text-slate-900 hover:text-teal-800 transition-colors">
                  LatestMortgageRates.ca
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  {lenderCountLabel} Lenders · Updated Twice Daily · Free &amp; Independent
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Compare Canadian mortgage rates, lender matchups, calculators, and open rate data.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs font-semibold">
            {utilitySlot}
            <a
              href={youtubeChannel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-700 transition hover:text-teal-800"
            >
              <YouTubeIcon />
              {youtubeChannel.label}
            </a>
            {/* Google "Add to favorites" button (standard JavaScript implementation).
                The library is loaded by BaseLayout.
                https://developers.google.com/search/docs/appearance/favorites */}
            {/* dangerouslySetInnerHTML keeps React from reconciling the button Google injects. */}
            <div data-favorites-button>
              <div
                google-add-preferred-source-btn=""
                data-theme="light"
                dangerouslySetInnerHTML={{ __html: "" }}
              />
            </div>
          </div>
        </div>

        {/* Unified 4-Column Link Directory */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 py-9 lg:grid-cols-4">
          {/* Column 1: Mortgage Rates */}
          <div>
            <h3 className={colHeadingClass}>Mortgage Rates</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {unifiedRateLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={colLinkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Top Lenders */}
          <div>
            <h3 className={colHeadingClass}>Top Lenders</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {unifiedLenderLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={colLinkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
              {lenderExtrasSlot ??
                defaultExtraLenderLinks.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={colLinkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
              <li className="pt-0.5">
                <a href="/lenders/" className="font-semibold text-teal-800 hover:underline">
                  All lenders →
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Compare & Calculators */}
          <div>
            <h3 className={colHeadingClass}>Compare &amp; Calculators</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="/compare/fixed-vs-variable/" className={colLinkClass}>
                  Fixed vs Variable
                </a>
              </li>
              <li>
                <a href="/compare/insured-vs-uninsured/" className={colLinkClass}>
                  Insured vs Uninsured
                </a>
              </li>
              {comparisonsSlot ?? (
                <>
                  {defaultLenderComparisons.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className={colLinkClass}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="/compare/" className="font-semibold text-teal-800 hover:underline">
                      All comparisons →
                    </a>
                  </li>
                </>
              )}
              <li className="pt-1">
                <a href="/tools/mortgage-calculator/" className={colLinkClass}>
                  Mortgage Calculator
                </a>
              </li>
              <li>
                <a href="/tools/renewal-offer-checker/" className={colLinkClass}>
                  Renewal Offer Checker
                </a>
              </li>
              <li>
                <a href="/tools/stress-test-qualifier/" className={colLinkClass}>
                  Stress Test Qualifier
                </a>
              </li>
              <li className="pt-0.5">
                <a href="/tools/" className="font-semibold text-teal-800 hover:underline">
                  All calculators →
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Research & Guides */}
          <div>
            <h3 className={colHeadingClass}>Research &amp; Guides</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="/real-mortgage-rates/" className={colLinkClass}>
                  Real Borrower Rates
                </a>
              </li>
              <li>
                <a href="/trends/" className={colLinkClass}>
                  Rate Trends
                </a>
              </li>
              <li>
                <a href="/rate-data/" className={colLinkClass}>
                  Rate Data &amp; Open Feed
                </a>
              </li>
              <li>
                <a href="/mortgage-market-drivers/" className={colLinkClass}>
                  BoC &amp; Bond Drivers
                </a>
              </li>
              <li>
                <a href="/mortgage-renewal-wave-tracker/" className={colLinkClass}>
                  Renewal Wave Tracker
                </a>
              </li>
              <li>
                <a href="/income-needed-to-buy-a-home-canada/" className={colLinkClass}>
                  Income Needed by City
                </a>
              </li>
              <li>
                <a href="/guides/negotiate-mortgage-rate/" className={colLinkClass}>
                  Negotiate Your Rate
                </a>
              </li>
              <li className="text-slate-600">
                <a href="/guides/" className={colLinkClass}>Guides</a>
                {" · "}
                <a href="/blog/" className={colLinkClass}>News</a>
                {" · "}
                <a href="/glossary/" className={colLinkClass}>Glossary</a>
              </li>
              <li className="text-slate-600">
                <a href="/methodology/" className={colLinkClass}>Methodology</a>
                {" · "}
                <a href="/press/" className={colLinkClass}>Press</a>
                {" · "}
                <a href="/widget/" className={colLinkClass}>Widget</a>
              </li>
              <li>
                <a
                  href="/mortgage-guide/?utm_source=site&utm_medium=footer&utm_campaign=mortgage_guide&utm_content=footer"
                  className={colLinkClass}
                >
                  Mortgage Toolkit ($29)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Compact Cities, Data Notes & Sibling Sites Strip */}
        <div className="space-y-2.5 border-t border-slate-300/80 py-6 text-xs leading-relaxed text-slate-600">
          {directoryNotesSlot}
          <p>
            <span className="font-semibold text-slate-700">More Canadian tools:</span>{" "}
            {portfolioSites.map((site, index) => (
              <span key={site.href}>
                {index > 0 ? " · " : ""}
                <a
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 transition hover:text-teal-800 hover:underline"
                >
                  {site.label}
                </a>
              </span>
            ))}
          </p>
        </div>

        {/* Bottom Legal & Disclaimer Bar */}
        <div className="space-y-3 border-t border-slate-300/80 pt-6">
          {showDisclaimer ? (
            <p className="text-xs leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-700">Disclaimer:</strong> Educational information only, not financial advice.
              Rates change without notice — verify current quotes directly with lenders and consult a qualified mortgage professional before making financial decisions.
            </p>
          ) : null}
          <div className="flex flex-col gap-3 text-xs text-slate-600 md:flex-row md:items-center md:justify-between">
            <nav aria-label="Site information" className="flex flex-wrap gap-x-4 gap-y-1.5">
              <a href="/about/" className={colLinkClass}>About</a>
              <a href="/editorial-policy/" className={colLinkClass}>Editorial policy</a>
              <a href="/contact/" className={colLinkClass}>Contact</a>
              <a href="/disclaimer/" className={colLinkClass}>Disclaimer</a>
              <a href="/privacy/" className={colLinkClass}>Privacy</a>
              <a href="/terms/" className={colLinkClass}>Terms</a>
              <a href="/unsubscribed/" className={colLinkClass}>Unsubscribe</a>
            </nav>
            <p className="text-slate-500">
              © {currentYear} LatestMortgageRates.ca · Not affiliated with any bank or lender.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
