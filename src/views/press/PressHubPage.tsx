"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { buildPressBrief } from "@/lib/pressBrief";

export default function PressHubPage() {
  const brief = buildPressBrief();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyQuote = async (idx: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(idx);
      window.setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://latestmortgagerates.ca/" },
          { name: "Press & Data Briefs" },
        ]}
      />

      <main className="min-h-screen bg-slate-50">
        <Header currentPage="rates" />

        {/* Hero */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
          <div className="max-w-6xl mx-auto px-4 py-14">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-3">
              Press Room &amp; Open Canadian Mortgage Data
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Below-the-Line Mortgage Index &amp; Press Briefs
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl">
              Live Canadian mortgage rate data for journalists, economists, mortgage brokers, and researchers — combining daily published rates across {brief.lenderCount} lenders with real borrower-reported negotiated medians.
            </p>
            <p className="text-sm text-teal-200 mt-4">
              Rates updated {brief.asOfLabel} · Borrower-reported window as of {brief.reportedAsOfLabel}
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
          {/* Headline Stats */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Current Headline Benchmarks
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {brief.stats.map((stat) => (
                <div key={stat.label} className="card-default p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-teal-700 mt-1.5">{stat.value}</p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{stat.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Ready-to-Cite Data Blurbs */}
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Ready-to-Quote Data Findings
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Free to quote or republish with attribution to <strong>LatestMortgageRates.ca</strong>. Click any card to copy the verified stat line.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {brief.quotes.map((item, idx) => (
                <div key={item.headline} className="card-default p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="font-bold text-slate-900">{item.headline}</h3>
                    <button
                      type="button"
                      onClick={() => copyQuote(idx, item.quote)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 hover:text-teal-800 text-xs font-semibold text-slate-700 border border-slate-200 transition"
                    >
                      {copiedIndex === idx ? "✓ Copied Citation" : "Copy Citation"}
                    </button>
                  </div>
                  <blockquote className="text-sm text-slate-700 leading-relaxed border-l-4 border-teal-500 pl-4 py-0.5">
                    {item.quote}
                  </blockquote>
                  <p className="text-xs text-slate-500 mt-2">
                    Source URL:{" "}
                    <a href={item.sourceUrl} className="text-teal-700 hover:underline">
                      {item.sourceUrl}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Direct Open Data & Embeds */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-default p-6 space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Open Datasets &amp; Live Feeds</h2>
              <p className="text-sm text-slate-600">
                Download machine-readable Canadian mortgage rates and historical series with zero paywall or API key required.
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="/api/rates.json" className="text-teal-700 font-semibold hover:underline">
                    → Live Daily Mortgage Rates (JSON)
                  </a>
                  <p className="text-xs text-slate-500">All {brief.lenderCount} lenders, posted &amp; special tiers, updated daily.</p>
                </li>
                <li>
                  <a href="/mortgage-rate-history/" className="text-teal-700 font-semibold hover:underline">
                    → Weekly Canadian Mortgage Rate History &amp; CSV
                  </a>
                  <p className="text-xs text-slate-500">Posted Big-5 median vs. lowest specials vs. borrower-reported weekly series.</p>
                </li>
                <li>
                  <a href="/real-mortgage-rates/" className="text-teal-700 font-semibold hover:underline">
                    → Borrower-Reported Real Mortgage Rates Report
                  </a>
                  <p className="text-xs text-slate-500">Negotiated discounts below posted rates across Canadian banks.</p>
                </li>
                <li>
                  <a href="/mortgage-break-costs/" className="text-teal-700 font-semibold hover:underline">
                    → Big 5 Mortgage Break Cost Illustrations
                  </a>
                  <p className="text-xs text-slate-500">Audited posted-rate IRD vs. 3-month interest table.</p>
                </li>
              </ul>
            </div>

            <div className="card-default p-6 space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Embeddable Charts &amp; Media Inquiries</h2>
              <p className="text-sm text-slate-600">
                Publishing a housing or Bank of Canada rate story? Embed live self-updating widgets directly in your article or reach out for custom cuts of our rate history.
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="/widget/" className="text-teal-700 font-semibold hover:underline">
                    → Free Live Rate &amp; Chart Widget Configurator
                  </a>
                  <p className="text-xs text-slate-500">Copy responsive iframe or script tags for realtor, broker, and news sites.</p>
                </li>
                <li>
                  <a href="/tools/renewal-payment-shock-calculator/" className="text-teal-700 font-semibold hover:underline">
                    → 2026–2027 Renewal Payment Shock Calculator
                  </a>
                  <p className="text-xs text-slate-500">Interactive shock model comparing posted auto-renewal vs. negotiated medians.</p>
                </li>
                <li>
                  <a href="/methodology/" className="text-teal-700 font-semibold hover:underline">
                    → Data Methodology &amp; Verification Standards
                  </a>
                  <p className="text-xs text-slate-500">How scraped lender shelves and self-reported borrower medians are audited.</p>
                </li>
              </ul>
              <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 text-sm">
                <p className="font-semibold text-slate-900">Media &amp; Research Contact</p>
                <p className="text-slate-600 mt-1">
                  For same-day Bank of Canada commentary, custom provincial slices, or data questions:{" "}
                  <a
                    href="mailto:contact@latestmortgagerates.ca?subject=Press%20%2F%20Data%20Inquiry"
                    className="font-semibold text-teal-700 hover:underline"
                  >
                    contact@latestmortgagerates.ca
                  </a>
                </p>
              </div>
            </div>
          </section>
        </div>

        <Footer />
      </main>
    </>
  );
}
