import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import EditorialByline from "@/components/EditorialByline";
import KeyTakeawaysTable from "@/components/KeyTakeawaysTable";
import FAQSection from "@/components/FAQSection";
import GuideCTA from "@/components/GuideCTA";
import AdUnit from "@/components/AdUnit";
import CalculatorRelatedTools from "@/components/CalculatorRelatedTools";
import { buildMarketDriversSnapshot, type BondObservation } from "@/lib/marketDrivers";

function BondChartSvg({ series }: { series: BondObservation[] }) {
  if (series.length < 2) return null;
  const width = 760;
  const height = 220;
  const padX = 48;
  const padY = 22;

  const yields = series.map((d) => d.yield);
  const minY = Math.floor((Math.min(...yields) - 0.1) * 10) / 10;
  const maxY = Math.ceil((Math.max(...yields) + 0.1) * 10) / 10;
  const spanY = Math.max(0.2, maxY - minY);

  const toX = (idx: number) =>
    padX + (idx / (series.length - 1)) * (width - padX * 2);
  const toY = (val: number) =>
    height - padY - ((val - minY) / spanY) * (height - padY * 2);

  const points = series.map((d, i) => `${toX(i).toFixed(1)},${toY(d.yield).toFixed(1)}`).join(" ");
  const areaPoints = `${toX(0).toFixed(1)},${(height - padY).toFixed(1)} ${points} ${toX(series.length - 1).toFixed(1)},${(height - padY).toFixed(1)}`;
  const first = series[0];
  const last = series[series.length - 1];
  const midY = (minY + maxY) / 2;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`5-year Government of Canada bond yield from ${first.date} to ${last.date}`}
      className="w-full h-auto"
    >
      <defs>
        <linearGradient id="bondArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d9488" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0d9488" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[minY, midY, maxY].map((tick) => {
        const y = toY(tick);
        return (
          <g key={tick}>
            <line x1={padX} y1={y} x2={width - padX} y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />
            <text x={padX - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#64748b">
              {tick.toFixed(2)}%
            </text>
          </g>
        );
      })}
      <polygon points={areaPoints} fill="url(#bondArea)" />
      <polyline points={points} fill="none" stroke="#0d9488" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx={toX(series.length - 1)} cy={toY(last.yield)} r="4.5" fill="#0f766e" />
      <text x={padX} y={height - 4} fontSize="11" fill="#64748b">
        {first.date}
      </text>
      <text x={width - padX} y={height - 4} textAnchor="end" fontSize="11" fill="#0f172a" fontWeight="600">
        {last.date} ({last.yield.toFixed(2)}%)
      </text>
    </svg>
  );
}

const FAQS = [
  {
    question: "Why do Canadian fixed mortgage rates move before Bank of Canada decisions?",
    answer:
      "Canadian 3-year and 5-year fixed mortgages are priced off Government of Canada (GoC) bond yields of matching maturity, not the Bank of Canada's overnight policy rate. Because bond markets price in inflation prints, employment data, and expected future BoC moves weeks ahead of schedule, fixed mortgage rates often rise or fall long before the Bank of Canada meets.",
  },
  {
    question: "What is a normal spread between the 5-year GoC bond yield and a 5-year fixed mortgage?",
    answer:
      "Historically, Canada's sharpest insured 5-year fixed rates sit roughly 1.00% to 1.45% (100–145 bps) above the 5-year GoC bond yield, while uninsured (20%+ down) 5-year fixed rates sit roughly 1.35% to 1.85% above the bond yield. When the spread narrows below ~100 bps, lenders typically raise fixed rates; when it widens well past ~170 bps, rate cuts often follow.",
  },
  {
    question: "How quickly do variable mortgage rates change after a Bank of Canada rate announcement?",
    answer:
      "Major Canadian banks typically adjust their Prime Rate within 24 hours of a Bank of Canada overnight-rate change, passing through the exact same basis-point move to variable mortgages and HELOCs.",
  },
  {
    question: "Should I lock a 120-day rate hold when bond yields start rising?",
    answer:
      "Yes — if you are within 120 days of purchasing or renewing and the 5-year GoC bond yield has risen sharply over the past 30 days, locking a free 120-day rate hold protects you from lender fixed-rate hikes while still letting you take a lower rate if yields retreat before closing.",
  },
];

export default function MarketDriversPage({ buildDateIso }: { buildDateIso: string }) {
  const data = buildMarketDriversSnapshot();
  const fmtBps = (v: number | null) =>
    v == null ? "N/A" : `${v >= 0 ? "+" : ""}${v} bps`;

  const badgeTone =
    data.fixedPressureSignal.tone === "up"
      ? "bg-rose-100 text-rose-800 border-rose-200"
      : data.fixedPressureSignal.tone === "down"
        ? "bg-emerald-100 text-emerald-800 border-emerald-200"
        : "bg-teal-100 text-teal-800 border-teal-200";

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://latestmortgagerates.ca/" },
          { name: "Rate Data", url: "https://latestmortgagerates.ca/rate-data/" },
          { name: "Mortgage Market Drivers" },
        ]}
      />

      <main className="min-h-screen bg-slate-50">
        <Header currentPage="rates" />

        {/* Hero */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-3">
                Live Canadian Rate Engines · Bank of Canada &amp; Bond Market
              </p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Canadian Mortgage Market Drivers
              </h1>
              <p className="text-xl text-slate-300">
                Track the exact two engines behind Canadian mortgage rates: the Bank of Canada overnight policy rate (variable) and the 5-year Government of Canada bond yield (fixed) — side by side with today&apos;s live lender spreads.
              </p>
              <EditorialByline
                reviewedIso={buildDateIso}
                sources="Sources: Bank of Canada Valet API (series V39079 & BD.CDN.5YR.DQ.YLD) and daily audited lender shelves."
                tone="onDark"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
          {/* Signal Callout */}
          <section className="card-default p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${badgeTone}`}>
                {data.fixedPressureSignal.label}
              </span>
              <p className="text-slate-700 mt-2 text-sm leading-relaxed max-w-3xl">
                {data.fixedPressureSignal.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href="/rates/5-year-fixed/"
                className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition"
              >
                5-Yr Fixed Rates →
              </a>
              <a
                href="/rates/variable/"
                className="px-4 py-2 rounded-lg border border-slate-300 hover:border-teal-600 text-slate-800 text-sm font-semibold transition"
              >
                Variable Rates
              </a>
            </div>
          </section>

          <KeyTakeawaysTable
            heading="Live Canadian Mortgage Market Drivers"
            asOfLabel={data.asOfLabel}
            rows={[
              {
                metric: "Bank of Canada Policy Rate / Big 5 Prime",
                value: `${data.bocPolicyRate.toFixed(2)}% / ${data.primeRate.toFixed(2)}%`,
                context: `Effective ${data.primeEffective}; drives variable mortgages & HELOCs`,
              },
              {
                metric: "5-Year GoC Benchmark Bond Yield",
                value: `${data.latestBond.yield.toFixed(2)}%`,
                context: `As of ${data.latestBond.date} (30-day move: ${fmtBps(data.bondChange30dBps)}; 90-day range: ${data.bond90dLow.toFixed(2)}%–${data.bond90dHigh.toFixed(2)}%)`,
              },
              {
                metric: "5-Yr Fixed Insured Spread Over Bond Yield",
                value: data.insuredBondSpreadBps != null ? `${data.insuredBondSpreadBps} bps` : "N/A",
                context: data.lowestFixed5Insured
                  ? `Lowest insured 5-yr fixed ${data.lowestFixed5Insured.rate.toFixed(2)}% (${data.lowestFixed5Insured.lender}) minus ${data.latestBond.yield.toFixed(2)}% bond`
                  : "Live lender audit",
              },
              {
                metric: "5-Yr Fixed Uninsured Spread Over Bond Yield",
                value: data.uninsuredBondSpreadBps != null ? `${data.uninsuredBondSpreadBps} bps` : "N/A",
                context: data.lowestFixed5Uninsured
                  ? `Lowest uninsured 5-yr fixed ${data.lowestFixed5Uninsured.rate.toFixed(2)}% (${data.lowestFixed5Uninsured.lender}) minus ${data.latestBond.yield.toFixed(2)}% bond`
                  : "Live lender audit",
              },
              ...(data.reportedFixed5Median
                ? [
                    {
                      metric: "Borrower-Reported 5-Yr Fixed Median (30d)",
                      value: `${data.reportedFixed5Median.label} (N=${data.reportedFixed5Median.n})`,
                      context: "Self-reported by Canadian borrowers online; separate from published shelves",
                    },
                  ]
                : []),
            ]}
          />

          {/* Bond Yield Chart */}
          <section className="card-default p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  5-Year Government of Canada Bond Yield (Recent 65 Trading Days)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Source: Bank of Canada Valet series BD.CDN.5YR.DQ.YLD. Fixed mortgage pricing tracks this benchmark.
                </p>
              </div>
              <a href="/blog/bond-yields-mortgage-rates-explained/" className="text-xs font-semibold text-teal-700 hover:underline">
                Read Full Bond-Spread Analysis →
              </a>
            </div>
            <BondChartSvg series={data.recentBondSeries} />
          </section>

          {/* BoC History & 2027 Schedule */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="card-default p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-3">
                    Recent Bank of Canada Policy Moves
                  </h2>
                  <table className="w-full text-sm">
                    <thead className="text-left text-xs uppercase text-slate-500 border-b border-slate-200">
                      <tr>
                        <th className="py-2">Date</th>
                        <th className="py-2 text-right">Overnight Rate</th>
                        <th className="py-2 text-right">Implied Prime</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {data.recentBocChanges.slice(0, 8).map((row) => (
                        <tr key={`${row.date}-${row.rate}`}>
                          <td className="py-2 text-slate-700">{row.date}</td>
                          <td className="py-2 text-right font-semibold text-slate-900">
                            {row.rate.toFixed(2)}%
                          </td>
                          <td className="py-2 text-right text-teal-700 font-medium">
                            {(row.rate + 2.2).toFixed(2)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>

                <section className="card-default p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-3">
                    2027 Bank of Canada Decision Calendar
                  </h2>
                  <p className="text-xs text-slate-600 mb-3">
                    Scheduled overnight policy announcements (10:00 AM ET). Variable-rate borrowers should watch these 8 dates:
                  </p>
                  <ul className="space-y-2 text-sm">
                    {data.upcomingBocDates2027.map((dt, idx) => (
                      <li
                        key={dt}
                        className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 border border-slate-100"
                      >
                        <span className="font-medium text-slate-800">{dt}</span>
                        {idx === 0 && (
                          <span className="text-[11px] font-bold uppercase text-teal-700 bg-teal-100 px-2 py-0.5 rounded-full">
                            Next Decision
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <FAQSection faqs={FAQS} title="Mortgage Market Drivers FAQs" />
            </div>

            <aside className="space-y-6">
              <GuideCTA variant="compact" utmMedium="cta_compact" utmContent="market_drivers" />
              <div className="card-default p-6 space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Explore Related Hubs</h2>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a href="/prime-rate/" className="text-teal-700 font-medium hover:underline">
                      → Canada Prime Rate Today (By Lender)
                    </a>
                  </li>
                  <li>
                    <a href="/mortgage-rate-forecast-2027/" className="text-teal-700 font-medium hover:underline">
                      → 2027 Canadian Mortgage Rate Forecast
                    </a>
                  </li>
                  <li>
                    <a href="/housing-market-forecast-2027/" className="text-teal-700 font-medium hover:underline">
                      → 2027 Canadian Housing Price Forecast
                    </a>
                  </li>
                  <li>
                    <a href="/income-needed-to-buy-a-home-canada/" className="text-teal-700 font-medium hover:underline">
                      → Income Needed to Buy a Home (By City)
                    </a>
                  </li>
                  <li>
                    <a href="/mortgage-renewal-wave-tracker/" className="text-teal-700 font-medium hover:underline">
                      → 2026–2027 Renewal Wave &amp; Stress Tracker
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
