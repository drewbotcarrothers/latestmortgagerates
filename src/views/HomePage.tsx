"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import RateFilters from "@/components/RateFilters";
import RateComparisonTable, { tableRateKey, type TableRate } from "@/components/RateComparisonTable";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import SocialShare from "@/components/SocialShare";
import NewsletterSignup from "@/components/NewsletterSignup";
import RateDropBanner from "@/components/RateDropBanner";
import RateTableSchema from "@/components/RateTableSchema";
import GuideCTA from "@/components/GuideCTA";
import AdUnit from "@/components/AdUnit";
import DiscoveryLinks from "@/components/DiscoveryLinks";
import IndexingLinks from "@/components/IndexingLinks";
import StrikingDistanceLenderLinks from "@/components/StrikingDistanceLenderLinks";
import RenewalAlertTrigger from "@/components/RenewalAlertTrigger";
import HeroRateCards from "@/components/homepage/HeroRateCards";
import PaymentHook from "@/components/homepage/PaymentHook";
import MarketPulseBar from "@/components/homepage/MarketPulseBar";
import BorrowerRangeBars from "@/components/homepage/BorrowerRangeBars";
import ToolsGrid from "@/components/homepage/ToolsGrid";
import { COMPARISONS } from "@/content/comparisons";
import { trackEvent } from "@/lib/analytics";
import { communityRates } from "@/lib/communityRates";
import { COMPARE_INDEX_HREF, compareHref } from "@/lib/compare";
import {
  buildMarketPulse,
  computeReturningVisitDelta,
  filtersForIntent,
  findLenderCompareHref,
  HOMEPAGE_INTENTS,
  VISIT_STORAGE_KEY,
  type HomepageIntent,
  type ReturningVisitBanner,
  type StoredVisitState,
} from "@/lib/homepageEngagement";
import {
  borrowerCreditLine,
  buildPaymentHook,
  buildRangeBars,
  changedFilter,
  DEFAULT_HOMEPAGE_FILTERS,
  filterPublishedRates,
  freshnessLine,
  heroCards,
  HOMEPAGE_H1,
  pageOfRates,
  PAYMENT_PRINCIPAL,
  showAllLabel,
  sortByRate,
  tableHeading,
  tableSummary,
  termAnalyticsValue,
  termChipLabel,
  type HomepageFilters,
} from "@/lib/homepageRates";
import { INSURED_SHORT_LABEL, mortgageTypeShortLabel, UNINSURED_SHORT_LABEL } from "@/lib/mortgageTypeCopy";
import { publishedRates as ratesData } from "@/lib/publishedRates";
import metadata from "@data/metadata.json";

interface Rate {
  lender_name: string;
  lender_slug: string;
  term_months: number;
  rate_type: string;
  rate: number;
  mortgage_type: string;
  apr?: string | null;
  posted_rate?: number | null;
  ltv_tier?: string | null;
  spread_to_prime?: string | null;
  source_url?: string;
  scraped_at?: string;
}

const RATE_HUB_DIRECTORY = [
  { href: "/rates/5-year-fixed/", label: "5-Year Fixed Rates" },
  { href: "/rates/3-year-fixed/", label: "3-Year Fixed Rates" },
  { href: "/rates/variable/", label: "Variable Mortgage Rates" },
  { href: "/rates/insured/", label: "Insured Rates (<20% down)" },
  { href: "/rates/uninsured/", label: "Uninsured Rates (20%+ down)" },
  { href: "/rates/renewal/", label: "Mortgage Renewal Rates" },
  { href: "/rates/refinance/", label: "Refinance Rates" },
  { href: "/rates/ontario/", label: "Ontario Mortgage Rates" },
  { href: "/rates/bc/", label: "BC Mortgage Rates" },
  { href: "/rates/alberta/", label: "Alberta Mortgage Rates" },
  { href: "/rates/quebec/", label: "Quebec Mortgage Rates" },
];

export default function Home() {
  const [filters, setFilters] = useState<HomepageFilters>(DEFAULT_HOMEPAGE_FILTERS);
  const [showAll, setShowAll] = useState(false);
  const [intent, setIntent] = useState<HomepageIntent>("all");
  const [principal, setPrincipal] = useState<number>(PAYMENT_PRINCIPAL);
  const [comparePicks, setComparePicks] = useState<TableRate[]>([]);
  const [returningBanner, setReturningBanner] = useState<ReturningVisitBanner | null>(null);
  const searchTimer = useRef<number | undefined>(undefined);

  const cards = useMemo(() => heroCards(), []);
  const bars = useMemo(() => buildRangeBars(), []);
  const payment = useMemo(() => buildPaymentHook(), []);
  const marketPulse = useMemo(() => buildMarketPulse(), []);
  const topComparisons = useMemo(() => COMPARISONS.slice(0, 8), []);

  const lowestVariableOption = useMemo(() => {
    const pool = (ratesData as Rate[]).filter(
      (rate) => rate.term_months === 60 && rate.rate_type === "variable" && typeof rate.rate === "number",
    );
    if (!pool.length) return null;
    const lowest = sortByRate(pool)[0];
    return {
      rate: lowest.rate,
      lenderName: lowest.lender_name,
      mortgageTypeLabel: mortgageTypeShortLabel(lowest.mortgage_type),
    };
  }, []);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("search")?.trim();
    if (query) {
      setFilters((prev) => ({ ...prev, term: "all", lenderQuery: query }));
      setShowAll(true);
    }
  }, []);

  // Returning-visitor rate delta banner + saved preference restore
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(VISIT_STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as StoredVisitState) : null;
      const nowIso = new Date().toISOString();
      const fixed5 = payment?.rate ?? null;
      const variable5 = lowestVariableOption?.rate ?? null;

      if (parsed) {
        if (typeof parsed.principal === "number" && parsed.principal >= 50_000 && parsed.principal <= 5_000_000) {
          setPrincipal(parsed.principal);
        }
        const delta = computeReturningVisitDelta(parsed, { nowIso, fixed5, variable5 });
        if (delta) {
          setReturningBanner(delta);
          trackEvent("returning_visitor_view", {
            days_since_last_visit: delta.daysSinceLastVisit,
            fixed_delta_bps: delta.fixedDeltaBps ?? 0,
            variable_delta_bps: delta.variableDeltaBps ?? 0,
          });
        }
      }

      const nextState: StoredVisitState = {
        lastVisitedIso: nowIso,
        intent: parsed?.intent ?? "all",
        principal: parsed?.principal ?? PAYMENT_PRINCIPAL,
        lastFixed5: fixed5,
        lastVariable5: variable5,
      };
      window.localStorage.setItem(VISIT_STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore storage access errors in private browsing modes.
    }
  }, [payment?.rate, lowestVariableOption?.rate]);

  const persistPreference = (patch: Partial<StoredVisitState>) => {
    try {
      const raw = window.localStorage.getItem(VISIT_STORAGE_KEY);
      const prev = raw ? (JSON.parse(raw) as StoredVisitState) : null;
      const next: StoredVisitState = {
        lastVisitedIso: prev?.lastVisitedIso ?? new Date().toISOString(),
        intent: patch.intent ?? prev?.intent ?? intent,
        principal: patch.principal ?? prev?.principal ?? principal,
        lastFixed5: prev?.lastFixed5 ?? payment?.rate ?? null,
        lastVariable5: prev?.lastVariable5 ?? lowestVariableOption?.rate ?? null,
      };
      window.localStorage.setItem(VISIT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage access errors.
    }
  };

  const lenders = useMemo(() => {
    return [...new Set((ratesData as Rate[]).map((rate) => rate.lender_slug))].sort();
  }, []);

  const sortedRates = useMemo(
    () => sortByRate(filterPublishedRates(ratesData as Rate[], filters)),
    [filters],
  );
  const visibleRates = pageOfRates(sortedRates, showAll);

  const handleFilterChange = (next: HomepageFilters) => {
    const change = changedFilter(filters, next);
    setFilters(next);
    setShowAll(false);
    if (!change) return;
    if (change.filter_type === "search") {
      window.clearTimeout(searchTimer.current);
      searchTimer.current = window.setTimeout(() => {
        trackEvent("filter_change", { ...change });
      }, 400);
    } else {
      trackEvent("filter_change", { ...change });
    }
  };

  const handleIntentSelect = (nextIntent: HomepageIntent) => {
    setIntent(nextIntent);
    setFilters((prev) => filtersForIntent(nextIntent, prev));
    setShowAll(false);
    persistPreference({ intent: nextIntent });
    trackEvent("homepage_intent_select", { intent: nextIntent });
  };

  const handlePrincipalChange = (nextPrincipal: number) => {
    setPrincipal(nextPrincipal);
    persistPreference({ principal: nextPrincipal });
  };

  const handleToggleCompare = (rate: TableRate) => {
    const key = tableRateKey(rate);
    setComparePicks((prev) => {
      if (prev.some((item) => tableRateKey(item) === key)) {
        return prev.filter((item) => tableRateKey(item) !== key);
      }
      const withoutSameLender = prev.filter((item) => item.lender_slug !== rate.lender_slug);
      if (withoutSameLender.length >= 2) return [withoutSameLender[1], rate];
      return [...withoutSameLender, rate];
    });
  };

  const trackLender = (
    rate: { lender_name: string; term_months: number; rate_type: string; mortgage_type?: string | null; rate: number },
    source: "hero_card" | "table",
  ) => {
    trackEvent("lender_table_click", {
      lender: rate.lender_name,
      term: termAnalyticsValue(String(rate.term_months)),
      rate_type: rate.rate_type,
      down_payment_tier: rate.mortgage_type ?? "unknown",
      rate: rate.rate,
      source,
    });
  };

  const activeIntentMeta = HOMEPAGE_INTENTS.find((item) => item.id === intent) ?? HOMEPAGE_INTENTS[0];
  const comparePairHref =
    comparePicks.length === 2
      ? findLenderCompareHref(comparePicks[0].lender_slug, comparePicks[1].lender_slug) ?? "/compare/"
      : "/compare/";
  const compareSpreadBps =
    comparePicks.length === 2 ? Math.round(Math.abs(comparePicks[0].rate - comparePicks[1].rate) * 100) : null;

  const lastUpdatedDate = metadata?.last_updated || new Date().toISOString();
  const fresh = freshnessLine(ratesData.length, lenders.length, lastUpdatedDate);

  return (
    <main className="min-h-screen bg-white">
      <RateDropBanner />
      <StructuredData rates={ratesData as Rate[]} lastUpdated={lastUpdatedDate} />
      <Header currentPage="rates" />

      {/* BAND 1 — Focused Deep-Navy Hero */}
      <section className="hero-gradient text-white">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 lg:pt-12">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {HOMEPAGE_H1}
              </h1>
              <p className="mt-2.5 text-sm text-slate-300">{fresh}</p>
            </div>

            <div className="flex items-center gap-5 text-sm font-medium">
              <a
                href="/mortgage-rate-history/"
                onClick={() => trackEvent("history_trends_click", { destination: "mortgage_rate_history", source: "hero" })}
                className="text-teal-200 transition hover:text-white hover:underline"
              >
                Rate History →
              </a>
              <a
                href="/trends/"
                onClick={() => trackEvent("history_trends_click", { destination: "trends", source: "hero" })}
                className="text-teal-200 transition hover:text-white hover:underline"
              >
                Rate Trends →
              </a>
            </div>
          </div>

          {returningBanner ? (
            <div
              role="status"
              className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-100"
            >
              <span>
                <strong className="font-semibold text-white">Welcome back:</strong> {returningBanner.summary}
              </span>
              <button
                type="button"
                onClick={() => setReturningBanner(null)}
                className="text-emerald-200 underline hover:text-white"
              >
                Dismiss
              </button>
            </div>
          ) : null}

          <HeroRateCards cards={cards} onLenderClick={(rate) => trackLender(rate, "hero_card")} />

          <MarketPulseBar
            pulse={marketPulse}
            tone="dark"
            onPulseClick={(destination) => trackEvent("market_pulse_click", { destination })}
          />

          <p className="mt-3 text-[11px] leading-relaxed text-slate-400">{borrowerCreditLine()}</p>
        </div>
      </section>

      <div className="bg-white">
        {/* BAND 2 — Primary Rate Workspace */}
        <section aria-labelledby="table-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="table-heading" className="text-2xl font-bold tracking-tight text-slate-900">
                {tableHeading(filters.term)}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {activeIntentMeta.helperText}{" "}
                <a
                  href={activeIntentMeta.ctaHref}
                  onClick={() => trackEvent("homepage_intent_cta_click", { intent: activeIntentMeta.id })}
                  className="font-medium text-teal-700 hover:underline"
                >
                  {activeIntentMeta.ctaLabel}
                </a>
              </p>
            </div>

            <div className="inline-flex flex-wrap rounded-lg bg-slate-100 p-1" role="group" aria-label="Mortgage goal">
              {HOMEPAGE_INTENTS.map((item) => {
                const active = intent === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleIntentSelect(item.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                      active
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            {payment ? (
              <PaymentHook
                hook={payment}
                variableOption={lowestVariableOption}
                principal={principal}
                onPrincipalChange={handlePrincipalChange}
                onInteract={(meta) =>
                  trackEvent("payment_hook_interact", {
                    control: meta.control,
                    principal: meta.principal,
                    rate_type: meta.rateType,
                  })
                }
                onCalculatorClick={(source) => {
                  if (source === "hero") trackEvent("calculator_cta_click", { source: "hero" });
                  else trackEvent("calculator_cta_click", { source: "payment_hook" });
                }}
              />
            ) : null}

            <div className="py-2">
              <RateFilters value={filters} onFilterChange={handleFilterChange} terms={ratesData as Rate[]} />
            </div>

            <div className="mt-4">
              <RateComparisonTable
                rates={visibleRates}
                summary={tableSummary(visibleRates.length, sortedRates.length, filters.term)}
                showAllLabel={showAllLabel(sortedRates.length, filters.term, showAll)}
                principal={principal}
                selectedCompareKeys={comparePicks.map((item) => tableRateKey(item))}
                onToggleCompare={handleToggleCompare}
                onShowAll={() => {
                  trackEvent("show_all_rates_click", {
                    active_term: termAnalyticsValue(filters.term),
                    total_rows: sortedRates.length,
                  });
                  setShowAll(true);
                }}
                onLenderClick={(rate) => trackLender(rate, "table")}
              />
            </div>
          </div>

          <RateTableSchema
            rates={sortedRates}
            lastUpdated={metadata.last_updated}
            termLabel={filters.term === "all" ? "All Terms" : termChipLabel(Number(filters.term))}
            rateTypeLabel={filters.rateType === "all" ? "Fixed & Variable" : filters.rateType === "fixed" ? "Fixed" : "Variable"}
            mortgageTypeLabel={
              filters.mortgageType === "all"
                ? `${INSURED_SHORT_LABEL} & ${UNINSURED_SHORT_LABEL}`
                : filters.mortgageType === "insured"
                  ? INSURED_SHORT_LABEL
                  : UNINSURED_SHORT_LABEL
            }
          />
        </section>

        {/* BAND 3 — Soft Slate Band: Borrower Medians + Focal-Point Renewal Grader */}
        <div className="scroll-mt-20 border-y border-slate-200/80 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
            <BorrowerRangeBars
              bars={bars}
              principal={principal}
              onRenewalClick={() => trackEvent("renewal_checker_cta_click", { source: "range_bar" })}
              onInlineGrade={(grade, rateType) =>
                trackEvent("inline_renewal_grade", {
                  grade: grade.grade,
                  rate_type: rateType,
                  offered_rate: grade.offeredRate,
                  delta_vs_median_bps: grade.deltaVsMedianBps,
                })
              }
            />
          </div>
        </div>

        {/* BAND 4 — Pure White: Interactive Tools + Symmetrical Light Retention Band */}
        <div className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
          <ToolsGrid
            onCalculatorClick={() => trackEvent("calculator_cta_click", { source: "tools_grid" })}
            onRenewalClick={() => trackEvent("renewal_checker_cta_click", { source: "tools_grid" })}
            onHistoryClick={() =>
              trackEvent("history_trends_click", { destination: "mortgage_rate_history", source: "tools_grid" })
            }
            onTrendsClick={() => trackEvent("history_trends_click", { destination: "trends", source: "tools_grid" })}
            onToolClick={(tool) => trackEvent("tools_grid_click", { tool })}
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left 6 cols: Direct NewsletterSignup (no triple-nested boxes or duplicate headings) */}
            <div className="lg:col-span-6">
              <NewsletterSignup
                variant="panel"
                anchorId="rate-alert"
                onInteract={(action) => {
                  trackEvent("rate_alert_interact", { action });
                  if (action === "submit") trackEvent("rate_alert_submit", { source: "homepage" });
                }}
              />
            </div>

            {/* Right 6 cols: Calm GuideCTA + 120-Day Calendar Alert stacked for balanced height */}
            <div className="space-y-5 lg:col-span-6">
              <GuideCTA
                variant="compact"
                tone="default"
                utmContent="homepage_conversion_strip"
                onCtaClick={() => trackEvent("guide_cta_click", { source: "homepage_conversion_strip" })}
              />
              <RenewalAlertTrigger
                variant="light"
                onDownload={(meta) =>
                  trackEvent("renewal_calendar_download", {
                    renewal_year: meta.renewalYear,
                    renewal_month: meta.renewalMonth,
                    source: "homepage",
                  })
                }
              />
            </div>
          </div>

          <AdUnit format="display" className="mt-10" />
        </div>

        {/* BAND 5 — Quiet Editorial Directory (3 Balanced Columns, 100% of SEO Links Preserved) */}
        <section
          aria-labelledby="directory-heading"
          className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 id="directory-heading" className="text-lg font-bold tracking-tight text-slate-900">
                  Browse Canadian mortgage data
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Every rate page, head-to-head lender matchup, city guide, and open JSON feed.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                <a
                  href="/api/rates.json"
                  download="mortgage-rates.json"
                  onClick={() => trackEvent("rate_data_download", { format: "json", source: "homepage" })}
                  className="text-slate-700 hover:text-teal-700 hover:underline"
                >
                  Download JSON feed ↓
                </a>
                <SocialShare
                  url="https://latestmortgagerates.ca"
                  title="Latest Mortgage Rates Canada"
                  description={`Compare ${ratesData.length} mortgage rates from ${lenders.length} Canadian lenders. Borrower reports are ${communityRates.attribution}.`}
                />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {/* Column 1: Rate Hubs */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                  Rate hubs by term &amp; province
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {RATE_HUB_DIRECTORY.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="text-slate-700 transition hover:text-teal-700 hover:underline">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Lender Pages & Head-to-Head Matchups */}
              <div>
                <StrikingDistanceLenderLinks variant="plain" heading="Canadian lender rates" />
                <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                  Popular comparisons
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-y-2 text-sm sm:grid-cols-2 sm:gap-x-4">
                  {topComparisons.map((page) => (
                    <li key={page.slug}>
                      <a href={compareHref(page.slug)} className="text-slate-700 transition hover:text-teal-700 hover:underline">
                        {page.left.shortName} vs {page.right.shortName}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm">
                  <a href={COMPARE_INDEX_HREF} className="font-semibold text-teal-700 hover:underline">
                    All {COMPARISONS.length} comparisons →
                  </a>
                </p>
              </div>

              {/* Column 3: Cities, History & Methodology */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                  Cities, calculators &amp; data
                </h3>
                <div className="mt-3 space-y-3 text-sm">
                  <DiscoveryLinks />
                  <IndexingLinks />
                  <p className="text-slate-600">
                    Read our{" "}
                    <a href="/methodology/" className="font-medium text-teal-700 hover:underline">
                      methodology
                    </a>
                    ,{" "}
                    <a href="/real-mortgage-rates/" className="font-medium text-teal-700 hover:underline">
                      real borrower-reported rates
                    </a>
                    , or{" "}
                    <a href="/press/" className="font-medium text-teal-700 hover:underline">
                      press &amp; data brief hub
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Floating Sticky 2-Lender Compare Pill */}
      {comparePicks.length > 0 ? (
        <div
          role="region"
          aria-label="Selected lenders to compare"
          className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-white shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-teal-300">Compare ({comparePicks.length}/2):</span>
              {comparePicks.map((pick) => (
                <span
                  key={tableRateKey(pick)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2 py-1 text-xs font-medium text-white"
                >
                  {pick.lender_name} ({pick.rate.toFixed(2)}%)
                  <button
                    type="button"
                    aria-label={`Remove ${pick.lender_name}`}
                    onClick={() => handleToggleCompare(pick)}
                    className="text-slate-300 hover:text-white"
                  >
                    ×
                  </button>
                </span>
              ))}
              {compareSpreadBps != null ? (
                <span className="whitespace-nowrap font-semibold text-emerald-300">
                  {compareSpreadBps === 0 ? "Same rate" : `${compareSpreadBps} bps spread`}
                </span>
              ) : (
                <span className="text-slate-400">Pick 1 more lender</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setComparePicks([])}
                className="text-xs font-medium text-slate-400 hover:text-white"
              >
                Clear
              </button>
              {comparePicks.length === 2 ? (
                <a
                  href={comparePairHref}
                  onClick={() =>
                    trackEvent("lender_compare_launch", {
                      lender_a: comparePicks[0].lender_slug,
                      lender_b: comparePicks[1].lender_slug,
                      spread_bps: compareSpreadBps ?? 0,
                      destination: comparePairHref,
                    })
                  }
                  className="whitespace-nowrap rounded-lg bg-teal-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-teal-400"
                >
                  Compare {comparePicks[0].lender_name} vs {comparePicks[1].lender_name} →
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <Footer />
    </main>
  );
}
