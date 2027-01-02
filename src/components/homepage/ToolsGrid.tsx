interface ToolsGridProps {
  onCalculatorClick: () => void;
  onRenewalClick: () => void;
  onHistoryClick: () => void;
  onTrendsClick: () => void;
  onToolClick?: (tool: string) => void;
}

const iconClass = "flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition group-hover:bg-teal-50 group-hover:text-teal-700";

export default function ToolsGrid({
  onCalculatorClick,
  onRenewalClick,
  onHistoryClick,
  onTrendsClick,
  onToolClick,
}: ToolsGridProps) {
  const tools = [
    {
      href: "/tools/renewal-payment-shock-calculator/",
      title: "Renewal Payment Shock",
      body: "Estimate your 2026–2027 monthly jump vs. bank auto-renewal.",
      onClick: () => onToolClick?.("renewal_payment_shock"),
      icon: (
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 7h7v7" />
        </svg>
      ),
    },
    {
      href: "/tools/renewal-offer-checker/",
      title: "Renewal Offer Checker",
      body: "Benchmark your lender’s quote against real borrower-reported rates.",
      onClick: onRenewalClick,
      icon: (
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
          <rect x="4" y="4" width="16" height="16" rx="2" />
        </svg>
      ),
    },
    {
      href: "/income-needed-to-buy-a-home-canada/",
      title: "Income Needed by City",
      body: "Stress-tested household income required across 15 Canadian cities.",
      onClick: () => onToolClick?.("income_needed"),
      icon: (
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5 12 4l9 6.5M5 10v9h14v-9M9 19v-5h6v5" />
        </svg>
      ),
    },
    {
      href: "/mortgage-market-drivers/",
      title: "Bond Yields & Drivers",
      body: "Live 5-year GoC bond yields, spreads, and 2027 BoC schedule.",
      onClick: () => onToolClick?.("market_drivers"),
      icon: (
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 19V5M4 19h16" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 15l3-4 3 2 4-6" />
        </svg>
      ),
    },
    {
      href: "/mortgage-renewal-wave-tracker/",
      title: "Renewal Wave Tracker",
      body: "Pandemic fixed renewal shocks vs. 2023–2024 3-year fixed relief.",
      onClick: () => onToolClick?.("renewal_wave"),
      icon: (
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" d="M4 19h4V9H4v10zM10 19h4V5h-4v14zM16 19h4v-7h-4v7z" />
        </svg>
      ),
    },
    {
      href: "/tools/mortgage-calculator/",
      title: "Payment Calculator",
      body: "Canadian semi-annual payments, CMHC insurance, and amortization.",
      onClick: onCalculatorClick,
      icon: (
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path strokeLinecap="round" d="M8 7h8M8 12h2M12 12h2M16 12h2M8 16h2M12 16h2M16 16h2" />
        </svg>
      ),
    },
  ];

  return (
    <section aria-labelledby="tools-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal-700">
            Calculators &amp; trackers
          </p>
          <h2 id="tools-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Interactive 2027 tools &amp; live trackers
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
          <a href="/mortgage-rate-history/" onClick={onHistoryClick} className="text-slate-600 hover:text-teal-700 hover:underline">
            Rate History
          </a>
          <a href="/trends/" onClick={onTrendsClick} className="text-slate-600 hover:text-teal-700 hover:underline">
            Rate Trends
          </a>
          <a
            href="/tools/mortgage-penalty-calculator/"
            onClick={() => onToolClick?.("penalty_calculator")}
            className="text-slate-600 hover:text-teal-700 hover:underline"
          >
            IRD Penalty
          </a>
          <a href="/tools/" className="text-teal-700 hover:text-teal-900 hover:underline">
            All 12 tools →
          </a>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <a
            key={tool.href}
            href={tool.href}
            onClick={tool.onClick}
            className="group flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <div className="flex items-center justify-between">
              <span className={iconClass}>{tool.icon}</span>
              <span className="text-xs font-medium text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-teal-700" aria-hidden="true">
                →
              </span>
            </div>
            <h3 className="text-sm font-bold tracking-tight text-slate-900 group-hover:text-teal-800">
              {tool.title}
            </h3>
            <p className="text-xs leading-relaxed text-slate-500">{tool.body}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
