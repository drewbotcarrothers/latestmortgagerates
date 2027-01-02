import type { ReactNode } from "react";
import { lenderCountLabel } from "@/lib/lenderCount";
import { INSURED_SHORT_LABEL, UNINSURED_SHORT_LABEL } from "@/lib/mortgageTypeCopy";

interface FooterProps {
  showDisclaimer?: boolean;
  tone?: "dark" | "grey";
  topSlot?: ReactNode;
}

// Inline SVG icons
const HomeIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const BookOpenIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const TrendIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const LibraryIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
  </svg>
);

const CalculatorIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

const MapPinIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ScaleIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h6l3 10 3-10h6M5 13h4m6 0h4" />
  </svg>
);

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

export default function Footer({ showDisclaimer = true, tone = "dark", topSlot }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const isGrey = tone === "grey";

  const navItems = [
    { href: "/", label: "Current Rates", icon: HomeIcon },
    { href: "/real-mortgage-rates/", label: "Real Mortgage Rates", icon: TrendIcon },
    { href: "/rate-data/", label: "Rate data", icon: TrendIcon },
    { href: "/guides/negotiate-mortgage-rate/", label: "Negotiate Your Rate", icon: BookOpenIcon },
    { href: "/tools/renewal-offer-checker/", label: "Renewal Offer Checker", icon: CalculatorIcon },
    { href: "/compare/", label: "Compare Mortgages", icon: ScaleIcon },
    { href: "/trends/", label: "Rate Trends", icon: TrendIcon },
    { href: "/guides/", label: "Guides", icon: BookOpenIcon },
    { href: "/blog/", label: "News", icon: BookOpenIcon },
    { href: "/glossary/", label: "Glossary", icon: LibraryIcon },
    { href: "/tools/", label: "Calculators", icon: CalculatorIcon },
    { href: "/methodology/", label: "Rate Methodology", icon: LibraryIcon },
  ];

  const wrapperClass = isGrey
    ? "border-t border-slate-300/80 bg-slate-200/75 text-slate-700"
    : "bg-slate-900 text-slate-300";
  const headingClass = isGrey ? "font-semibold text-slate-900 mb-4" : "font-semibold text-white mb-4";
  const linkClass = isGrey
    ? "text-slate-700 hover:text-teal-800 transition-colors text-sm"
    : "text-slate-400 hover:text-teal-400 transition-colors text-sm";
  const navLinkClass = isGrey
    ? "group flex items-center gap-2 text-slate-700 hover:text-teal-800 transition-all duration-200 text-sm"
    : "group flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-all duration-200 text-sm";
  const iconMutedClass = isGrey
    ? "text-slate-500 group-hover:text-teal-800 transition-colors"
    : "text-slate-500 group-hover:text-teal-400 transition-colors";
  const dividerClass = isGrey ? "border-slate-300/80" : "border-slate-800";

  return (
    <footer className={wrapperClass}>
      {/* Trust Banner (separate bar on dark footer; integrated cleanly on grey footer) */}
      {!isGrey ? (
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-slate-400">{lenderCountLabel} Lenders Compared</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-teal-500"></div>
                <span className="text-slate-400">Updated Twice Daily</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <span className="text-slate-400">100% Free & Independent</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className={`${isGrey ? "max-w-6xl px-4 sm:px-6 py-14" : "max-w-7xl px-4 py-12"} mx-auto`}>
        {/* Optional merged directory / top content inside the same section */}
        {topSlot ? (
          <div className={`mb-10 border-b ${dividerClass} pb-10`}>
            {topSlot}
          </div>
        ) : null}

        {isGrey ? (
          <div className={`mb-8 flex flex-wrap items-center justify-center gap-6 border-b ${dividerClass} pb-6 text-xs font-medium text-slate-600`}>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
              <span>{lenderCountLabel} Lenders Compared</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal-600" aria-hidden="true" />
              <span>Updated Twice Daily</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
              <span>100% Free &amp; Independent</span>
            </div>
          </div>
        ) : null}

        {/* Disclaimer */}
        {showDisclaimer && (
          <div
            className={
              isGrey
                ? "mb-10 rounded-xl border border-amber-200 bg-amber-50/80 p-5"
                : "mb-10 p-5 bg-amber-500/10 rounded-xl border border-amber-500/20"
            }
          >
            <div className="flex items-start gap-3">
              <div className={isGrey ? "p-1.5 bg-amber-100 rounded-lg mt-0.5" : "p-1.5 bg-amber-500/20 rounded-lg mt-0.5"}>
                <svg
                  className={isGrey ? "w-5 h-5 text-amber-700" : "w-5 h-5 text-amber-400"}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h4 className={isGrey ? "font-semibold text-amber-950 mb-1" : "font-semibold text-amber-200 mb-1"}>
                  Important Disclaimer
                </h4>
                <p className={isGrey ? "text-sm text-amber-900/80 leading-relaxed" : "text-sm text-amber-200/80 leading-relaxed"}>
                  The information on this website is for educational purposes only and does not constitute financial advice.
                  Rates are subject to change without notice. Always verify current rates with lenders and consult with a qualified
                  mortgage professional before making financial decisions.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Latest Mortgage Rates Canada"
                width={50}
                height={50}
                loading="lazy"
                className="rounded-lg"
              />
              <div>
                <h3 className={isGrey ? "font-bold text-slate-900 text-lg" : "font-bold text-white text-lg"}>
                  LatestMortgageRates.ca
                </h3>
              </div>
            </div>
            <p className={isGrey ? "text-sm text-slate-600 mb-4" : "text-sm text-slate-400 mb-4"}>
              Compare mortgage rates from Canada&apos;s top lenders. Making home financing transparent and accessible since 2025.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className={isGrey ? "inline-flex items-center gap-1.5 text-xs text-slate-500" : "inline-flex items-center gap-1.5 text-xs text-slate-500"}>
                <MapPinIcon />
                Canada
              </span>
              <a
                href={youtubeChannel.href}
                target="_blank"
                rel="noopener noreferrer"
                className={isGrey ? "inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-teal-700 transition-colors" : "inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-teal-400 transition-colors"}
              >
                <YouTubeIcon />
                {youtubeChannel.label}
              </a>
            </div>
            {/* Google "Add to favorites" button (standard JavaScript implementation).
                The library is loaded by BaseLayout.
                https://developers.google.com/search/docs/appearance/favorites */}
            {/* dangerouslySetInnerHTML keeps React from reconciling the button Google injects. */}
            <div className="mt-4" data-favorites-button>
              {isGrey ? (
                <div
                  google-add-preferred-source-btn=""
                  data-theme="light"
                  dangerouslySetInnerHTML={{ __html: "" }}
                />
              ) : (
                <div
                  google-add-preferred-source-btn=""
                  data-theme="dark"
                  dangerouslySetInnerHTML={{ __html: "" }}
                />
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className={headingClass}>Quick Links</h4>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={navLinkClass}>
                    <span className={iconMutedClass}><item.icon /></span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Lenders */}
          <div>
            <h4 className={headingClass}>Top Lenders</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/lenders/", label: "All lenders" },
                { href: "/lenders/rbc/", label: "RBC Royal Bank" },
                { href: "/lenders/td/", label: "TD Bank" },
                { href: "/lenders/scotiabank/", label: "Scotiabank" },
                { href: "/lenders/bmo/", label: "BMO" },
                { href: "/lenders/cibc/", label: "CIBC" },
                { href: "/lenders/simplii/", label: "Simplii" },
                { href: "/lenders/nesto/", label: "nesto" },
                { href: "/lenders/cmls/", label: "CMLS" },
                { href: "/lenders/wealthsimple/", label: "Wealthsimple" },
                { href: "/lenders/truenorth/", label: "True North Mortgage" },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className={headingClass}>Resources</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/rates/5-year-fixed/", label: "5-Year Fixed Rates" },
                { href: "/rates/variable/", label: "Variable Rates" },
                { href: "/rates/insured/", label: INSURED_SHORT_LABEL },
                { href: "/rates/uninsured/", label: UNINSURED_SHORT_LABEL },
                { href: "/compare/", label: "Compare Mortgages" },
                { href: "/compare/fixed-vs-variable/", label: "Fixed vs Variable" },
                { href: "/compare/insured-vs-uninsured/", label: "Insured vs Uninsured" },
                { href: "/tools/", label: "Calculators" },
                { href: "/tools/stress-test-qualifier/", label: "Stress Test" },
                { href: "/blog/", label: "Blog" },
                { href: "/guides/", label: "Free Guides" },
                { href: "/guides/heloc-rates-canada/", label: "HELOC rates" },
                { href: "/mortgage-guide/?utm_source=site&utm_medium=footer&utm_campaign=mortgage_guide&utm_content=footer", label: "Mortgage Toolkit ($29)" },
                { href: "/glossary/", label: "Rate Glossary" },
                { href: "/income-needed-to-buy-a-home-canada/", label: "Income Needed by City" },
                { href: "/mortgage-market-drivers/", label: "BoC & Bond Market Drivers" },
                { href: "/mortgage-renewal-wave-tracker/", label: "Renewal Wave Tracker" },
                { href: "/press/", label: "Press & Data Briefs" },
                { href: "/widget/", label: "Free Rate Widget" },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More Canadian tools */}
          <div>
            <h4 className={headingClass}>More Canadian tools</h4>
            <ul className="space-y-2.5">
              {portfolioSites.map((site) => (
                <li key={site.href}>
                  <a
                    href={site.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {site.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className={headingClass}>Legal</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="/about/" className={linkClass}>About</a>
              </li>
              <li>
                <a href="/editorial-policy/" className={linkClass}>Editorial policy</a>
              </li>
              <li>
                <a href="/contact/" className={linkClass}>Contact</a>
              </li>
              <li>
                <a href="/disclaimer/" className={linkClass}>Disclaimer</a>
              </li>
              <li>
                <a href="/privacy/" className={linkClass}>Privacy Policy</a>
              </li>
              <li>
                <a href="/terms/" className={linkClass}>Terms of Service</a>
              </li>
              <li>
                <a href="/unsubscribed/" className={linkClass}>Unsubscribe</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 border-t ${dividerClass}`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <nav aria-label="Site information" className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm">
              <a href="/about/" className={linkClass}>About</a>
              <a href="/editorial-policy/" className={linkClass}>Editorial policy</a>
              <a href="/contact/" className={linkClass}>Contact</a>
              <a href="/disclaimer/" className={linkClass}>Disclaimer</a>
              <a href="/privacy/" className={linkClass}>Privacy</a>
              <a href="/terms/" className={linkClass}>Terms</a>
            </nav>
            <p className="text-center text-sm text-slate-500">
              © {currentYear} LatestMortgageRates.ca - All rights reserved.
            </p>
            <p className={isGrey ? "text-center text-xs text-slate-500 max-w-xl" : "text-center text-xs text-slate-600 max-w-xl"}>
              Not affiliated with any bank or mortgage lender. Rates are for comparison purposes only.
              Lender names and logos are trademarks of their respective owners, used for identification only.
              No endorsement is implied.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
