interface ToolsGridProps {
  onCalculatorClick: () => void;
  onRenewalClick: () => void;
  onHistoryClick: () => void;
  onTrendsClick: () => void;
  onToolClick?: (tool: string) => void;
}

const iconClass = "flex h-9 w-9 items-center justify-center rounded-[9px] bg-cyan-50 text-cyan-800";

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
      badge: "2026–2027",
      body: "Model your monthly renewal jump vs. bank auto-renewal loyalty tax.",
      onClick: () => onToolClick?.("renewal_payment_shock"),
      icon: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 7h7v7" />
        </svg>
      ),
    },
    {
      href: "/tools/renewal-offer-checker/",
      title: "Renewal Offer Checker",
      badge: "Grade Card",
      body: "Grade your lender’s quote against borrower-reported medians + PNG card.",
      onClick: onRenewalClick,
      icon: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
          <rect x="4" y="4" width="16" height="16" rx="2" />
        </svg>
      ),
    },
    {
      href: "/income-needed-to-buy-a-home-canada/",
      title: "Income Needed by City",
      badge: "15 Cities",
      body: "Minimum qualifying household income across 15 Canadian housing markets.",
      onClick: () => onToolClick?.("income_needed"),
      icon: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5 12 4l9 6.5M5 10v9h14v-9M9 19v-5h6v5" />
        </svg>
      ),
    },
    {
      href: "/mortgage-market-drivers/",
      title: "Bond Yields & Drivers",
      badge: "Live GoC",
      body: "5-year GoC bond yields, fixed-rate spreads, and BoC decision schedule.",
      onClick: () => onToolClick?.("market_drivers"),
      icon: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 19V5M4 19h16" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 15l3-4 3 2 4-6" />
        </svg>
      ),
    },
    {
      href: "/mortgage-renewal-wave-tracker/",
      title: "Renewal Wave Tracker",
      badge: "Cohorts",
      body: "2021–2022 pandemic fixed shocks vs. 2023–2024 3-year fixed relief.",
      onClick: () => onToolClick?.("renewal_wave"),
      icon: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" d="M4 19h4V9H4v10zM10 19h4V5h-4v14zM16 19h4v-7h-4v7z" />
        </svg>
      ),
    },
    {
      href: "/tools/mortgage-calculator/",
      title: "Mortgage Calculator",
      badge: "Semi-Annual",
      body: "Monthly payments, CMHC insurance, and amortization at today’s rates.",
      onClick: onCalculatorClick,
      icon: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path strokeLinecap="round" d="M8 7h8M8 12h2M12 12h2M16 12h2M8 16h2M12 16h2M16 16h2" />
        </svg>
      ),
    },
  ];

  return (
    <section aria-labelledby="tools-heading" className="mt-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="tools-heading" className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
          Interactive 2027 tools &amp; live trackers
        </h2>
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <a
            href="/mortgage-rate-history/"
            onClick={onHistoryClick}
            className="text-teal-700 hover:underline"
          >
            Rate History →
          </a>
          <a
            href="/trends/"
            onClick={onTrendsClick}
            className="text-teal-700 hover:underline"
          >
            Rate Trends →
          </a>
          <a
            href="/tools/mortgage-penalty-calculator/"
            onClick={() => onToolClick?.("penalty_calculator")}
            className="text-teal-700 hover:underline"
          >
            Big-5 IRD Penalty →
          </a>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <a
            key={tool.href}
            href={tool.href}
            onClick={tool.onClick}
            className="flex min-h-[124px] flex-col gap-2 rounded-[14px] border border-slate-200 bg-white p-4 shadow-sm transition hover:border-cyan-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={iconClass}>{tool.icon}</span>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600">
                {tool.badge}
              </span>
            </div>
            <h3 className="text-sm font-semibold tracking-tight text-slate-900">{tool.title}</h3>
            <p className="text-xs leading-snug text-slate-500">{tool.body}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
