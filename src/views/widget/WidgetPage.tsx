"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { lenderCountLabel } from "@/lib/lenderCount";
import { publishedRates } from "@/lib/publishedRates";

type WidgetMode = "live-iframe" | "history-chart" | "script-card";

export default function WidgetPage() {
  const [mode, setMode] = useState<WidgetMode>("live-iframe");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [limit, setLimit] = useState("5");
  const [copied, setCopied] = useState(false);

  const embedCode =
    mode === "live-iframe"
      ? `<iframe src="https://latestmortgagerates.ca/embed/live-rates/${theme === "dark" ? "?theme=dark" : ""}" title="Live Canadian Mortgage Rates" width="100%" height="340" style="max-width:440px;border:0;border-radius:12px;" loading="lazy"></iframe>`
      : mode === "history-chart"
        ? `<iframe src="https://latestmortgagerates.ca/embed/mortgage-rate-history/" title="Canadian Mortgage Rate History (Posted vs Negotiated)" width="100%" height="440" style="border:0;border-radius:12px;" loading="lazy"></iframe>`
        : `<script src="https://latestmortgagerates.ca/widget/widget.js" data-theme="${theme}" data-limit="${limit}"></script>`;

  const previewSrc =
    mode === "live-iframe"
      ? `/embed/live-rates/${theme === "dark" ? "?theme=dark" : ""}`
      : mode === "history-chart"
        ? "/embed/mortgage-rate-history/"
        : "/widget/preview.html";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white py-12">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-2">
            Free Embeds for Canadian Realtors, Brokers &amp; Publishers
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Free Canadian Mortgage Rate Widgets
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl">
            Drop live Canadian mortgage rates or our weekly Posted vs. Borrower-Reported rate chart onto your real estate, brokerage, or finance site in 10 seconds — auto-updated daily, 100% free.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        {/* Interactive Configurator */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">1. Choose &amp; Customize Your Widget</h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="block text-sm font-semibold text-slate-700 mb-2">Widget Type</span>
                <div className="space-y-2">
                  {[
                    {
                      id: "live-iframe" as const,
                      title: "Live Rates Snapshot (Responsive Iframe)",
                      desc: "Best 5-yr fixed insured/uninsured, 3-yr fixed, variable & BoC Prime.",
                    },
                    {
                      id: "history-chart" as const,
                      title: "Posted vs. Negotiated Rate Chart (Iframe)",
                      desc: "Weekly Canadian mortgage rate trend chart for articles & newsletters.",
                    },
                    {
                      id: "script-card" as const,
                      title: "Compact Rate List (<script> Tag)",
                      desc: "Lightweight drop-in JavaScript widget showing top 5-year fixed offers.",
                    },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMode(opt.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition ${
                        mode === opt.id
                          ? "border-teal-600 bg-teal-50/70 ring-1 ring-teal-500"
                          : "border-slate-200 bg-slate-50 hover:bg-white"
                      }`}
                    >
                      <p className="text-sm font-semibold text-slate-900">{opt.title}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {mode !== "history-chart" && (
                <div>
                  <label htmlFor="widget-theme" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Color Theme
                  </label>
                  <select
                    id="widget-theme"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value as "light" | "dark")}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-sm"
                  >
                    <option value="light">Light (white background)</option>
                    <option value="dark">Dark (slate background)</option>
                  </select>
                </div>
              )}

              {mode === "script-card" && (
                <div>
                  <label htmlFor="widget-limit" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Number of Rates Shown
                  </label>
                  <select
                    id="widget-limit"
                    value={limit}
                    onChange={(e) => setLimit(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-sm"
                  >
                    <option value="3">Top 3 rates</option>
                    <option value="5">Top 5 rates</option>
                    <option value="10">Top 10 rates</option>
                  </select>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Live Preview
              </p>
              <div className="rounded-xl border border-slate-200 bg-slate-100 p-3 overflow-hidden">
                <iframe
                  key={previewSrc}
                  src={previewSrc}
                  className={`w-full rounded-lg bg-white ${
                    mode === "history-chart" ? "h-[430px]" : "h-[340px]"
                  }`}
                  title="Mortgage Rate Widget Preview"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Copy Embed Code */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">2. Copy &amp; Paste Embed Code</h2>
              <p className="text-sm text-slate-600">
                Works on WordPress, Squarespace, Wix, Webflow, Ghost, and custom HTML sites.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition"
            >
              {copied ? "✓ Embed Code Copied" : "Copy Embed Code"}
            </button>
          </div>
          <pre className="bg-slate-900 text-teal-100 p-4 rounded-xl overflow-x-auto text-xs sm:text-sm leading-relaxed">
            <code>{embedCode}</code>
          </pre>
        </section>

        {/* Live Coverage Strip */}
        <section className="bg-gradient-to-r from-slate-900 to-teal-900 rounded-2xl p-6 md:p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-teal-300">{lenderCountLabel}</p>
              <p className="text-sm text-slate-300 mt-1">Canadian Lenders Audited Daily</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-teal-300">{publishedRates.length}+</p>
              <p className="text-sm text-slate-300 mt-1">Live Rate Quotes in JSON Feed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-teal-300">$0</p>
              <p className="text-sm text-slate-300 mt-1">Free Forever with Attribution Link</p>
            </div>
          </div>
          <p className="text-center text-xs text-slate-400 mt-6">
            Journalists and researchers can also pull raw CSV/JSON feeds from our{" "}
            <a href="/press/" className="text-teal-300 underline hover:text-white">
              Press &amp; Data Brief Hub
            </a>
            .
          </p>
        </section>
      </div>

      <Footer />
    </main>
  );
}
