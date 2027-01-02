"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import RateFilters from "@/components/RateFilters";
import RateComparisonTable, { type TableRate } from "@/components/RateComparisonTable";
import MortgageCalculator from "@/components/MortgageCalculator";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import SocialShare from "@/components/SocialShare";
import NewsletterSignup from "@/components/NewsletterSignup";
import RateDropBanner from "@/components/RateDropBanner";
import RateTableSchema from "@/components/RateTableSchema";
import RateHubLinks from "@/components/RateHubLinks";
import CommunityCallout from "@/components/community/CommunityCallout";
import CompareLinks from "@/components/CompareLinks";
import GuideCTA from "@/components/GuideCTA";
import AdUnit from "@/components/AdUnit";
import DiscoveryLinks from "@/components/DiscoveryLinks";
import IndexingLinks from "@/components/IndexingLinks";
import StrikingDistanceLenderLinks from "@/components/StrikingDistanceLenderLinks";
import RateAnswer from "@/components/RateAnswer";
import RenewalAlertTrigger from "@/components/RenewalAlertTrigger";
import HeroRateCards from "@/components/homepage/HeroRateCards";
import PaymentHook from "@/components/homepage/PaymentHook";
import MarketPulseBar from "@/components/homepage/MarketPulseBar";
import BorrowerRangeBars from "@/components/homepage/BorrowerRangeBars";
import ToolsGrid from "@/components/homepage/ToolsGrid";
import { trackEvent } from "@/lib/analytics";
import { communityRates } from "@/lib/communityRates";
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
    setComparePicks((prev) => {
      const exists = prev.some((item) => item.lender_slug === rate.lender_slug);
      if (exists) return prev.filter((item) => item.lender_slug !== rate.lender_slug);
      if (prev.length >= 2) return [prev[1], rate];
      return [...prev, rate];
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

      <section className="hero-gradient text-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-9">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-teal-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.22)]" aria-hidden="true" />
            Live rates · Updated daily
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            {HOMEPAGE_H1}
          </h1>
          <div className="mt-3.5 flex flex-col items-start gap-2 text-[0.9375rem] text-slate-300 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
            <p className="inline-flex items-center gap-2">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0 text-teal-300">
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" d="M12 7v5l3 2" />
              </svg>
              <span>{fresh}</span>
            </p>
            <span className="hidden text-slate-500 sm:inline" aria-hidden="true">·</span>
            <p className="inline-flex items-center gap-3.5 text-sm font-semibold">
              <a
                href="/mortgage-rate-history/"
                onClick={() => trackEvent("history_trends_click", { destination: "mortgage_rate_history", source: "hero" })}
                className="rounded-sm text-teal-200 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                Rate History →
              </a>
              <a
                href="/trends/"
                onClick={() => trackEvent("history_trends_click", { destination: "trends", source: "hero" })}
                className="rounded-sm text-teal-200 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                Rate Trends →
              </a>
            </p>
          </div>

          {returningBanner ? (
            <div
              role="status"
              className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-2 text-xs text-emerald-100"
            >
              <span>
                <strong className="font-bold text-white">Welcome back:</strong> {returningBanner.summary}
              </span>
              <button
                type="button"
                onClick={() => setReturningBanner(null)}
                className="text-emerald-200 hover:text-white underline"
              >
                Dismiss
              </button>
            </div>
          ) : null}

          <HeroRateCards cards={cards} onLenderClick={(rate) => trackLender(rate, "hero_card")} />
          <p className="mt-3 text-xs leading-relaxed text-slate-300">{borrowerCreditLine()}</p>
        </div>
      </section>

      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-12">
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

          <MarketPulseBar
            pulse={marketPulse}
            onPulseClick={(destination) => trackEvent("market_pulse_click", { destination })}
          />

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

          <section aria-labelledby="table-heading" className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-4 py-5 sm:px-5">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 id="table-heading" className="text-lg font-bold tracking-tight text-slate-900">
                    {tableHeading(filters.term)}
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Defaulted to 5-year terms so the lowest specials you see are real 5-year products, not 6-month teasers.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Mortgage goal">
                  {HOMEPAGE_INTENTS.map((item) => {
                    const active = intent === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleIntentSelect(item.id)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 ${
                          active
                            ? "bg-teal-700 text-white shadow-xs"
                            : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-300 hover:bg-teal-50/60"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                <span>{activeIntentMeta.helperText}</span>
                <a
                  href={activeIntentMeta.ctaHref}
                  onClick={() => trackEvent("homepage_intent_cta_click", { intent: activeIntentMeta.id })}
                  className="font-semibold text-teal-700 hover:underline"
                >
                  {activeIntentMeta.ctaLabel}
                </a>
              </div>

              <RateFilters value={filters} onFilterChange={handleFilterChange} terms={ratesData as Rate[]} />
            </div>

            <RateComparisonTable
              rates={visibleRates}
              summary={tableSummary(visibleRates.length, sortedRates.length, filters.term)}
              showAllLabel={showAllLabel(sortedRates.length, filters.term, showAll)}
              principal={principal}
              selectedCompareSlugs={comparePicks.map((item) => item.lender_slug)}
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
          </section>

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

          <ToolsGrid
            onCalculatorClick={() => trackEvent("calculator_cta_click", { source: "tools_grid" })}
            onRenewalClick={() => trackEvent("renewal_checker_cta_click", { source: "tools_grid" })}
            onHistoryClick={() =>
              trackEvent("history_trends_click", { destination: "mortgage_rate_history", source: "tools_grid" })
            }
            onTrendsClick={() => trackEvent("history_trends_click", { destination: "trends", source: "tools_grid" })}
            onToolClick={(tool) => trackEvent("tools_grid_click", { tool })}
          />

          <div className="mt-7 grid items-start gap-4 lg:grid-cols-2">
            <NewsletterSignup
              variant="panel"
              anchorId="rate-alert"
              introHeading="Get alerted when 5-year rates drop"
              introText="The monthly mortgage rate report, sent when it can actually help — a short email with the latest published specials."
              onInteract={(action) => {
                trackEvent("rate_alert_interact", { action });
                if (action === "submit") trackEvent("rate_alert_submit", { source: "homepage" });
              }}
            />
            <GuideCTA
              variant="compact"
              tone="inverse"
              utmContent="homepage_conversion_strip"
              onCtaClick={() => trackEvent("guide_cta_click", { source: "homepage_conversion_strip" })}
            />
          </div>

          <RenewalAlertTrigger
            className="mt-6"
            onDownload={(meta) =>
              trackEvent("renewal_calendar_download", {
                renewal_year: meta.renewalYear,
                renewal_month: meta.renewalMonth,
                source: "homepage",
              })
            }
          />

          <div className="pt-8">
            <RateAnswer focus="hub" />
            <RateHubLinks className="mt-8" />
            <CommunityCallout className="mt-8" />
            <CompareLinks className="mt-8" />
            <section className="card-default mt-8 p-6">
              <h2 className="mb-2 text-xl font-bold text-slate-900">Lender, calculator, and city pages</h2>
              <DiscoveryLinks />
              <IndexingLinks className="mt-3" />
            </section>
            <StrikingDistanceLenderLinks className="mt-8" />
            <AdUnit format="display" className="mt-8" />

            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <div className="card-default p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="mb-1 text-lg font-bold text-slate-900">Download Rate Data</h2>
                    <p className="text-xs text-slate-500">Current Canadian rates as JSON for your own analysis.</p>
                  </div>
                  <a
                    href="/api/rates.json"
                    download="mortgage-rates.json"
                    onClick={() => trackEvent("rate_data_download", { format: "json", source: "homepage" })}
                    className="btn-primary shrink-0"
                  >
                    Download JSON
                  </a>
                </div>
              </div>

              <div className="card-default p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="mb-1 text-lg font-bold text-slate-900">Share These Rates</h2>
                    <p className="text-xs text-slate-500">Found a strong rate? Share it with friends or family.</p>
                  </div>
                  <SocialShare
                    url="https://latestmortgagerates.ca"
                    title="Latest Mortgage Rates Canada"
                    description={`Compare ${ratesData.length} mortgage rates from ${lenders.length} Canadian lenders. Borrower reports are ${communityRates.attribution}.`}
                  />
                </div>
              </div>
            </div>

            <div className="mt-8">
              <MortgageCalculator />
            </div>
            <AdUnit format="display" className="mt-8" />

            <div className="card-default mt-8 p-6">
              <h2 className="mb-4 text-xl font-bold text-slate-900">More Mortgage Calculators</h2>
              <p className="mb-5 text-slate-600">
                Explore our full suite of{" "}
                <a href="/tools/" className="font-medium text-teal-600 hover:underline">
                  free Canadian mortgage tools
                </a>{" "}
                to plan every aspect of your home purchase.
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <a href="/tools/mortgage-calculator/" className="group flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 transition-all hover:bg-white hover:shadow-sm">
                  <span className="text-xl" aria-hidden="true">🧮</span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-teal-600">Payment Calculator</p>
                    <p className="text-xs text-slate-500">Monthly payments &amp; amortization</p>
                  </div>
                </a>
                <a href="/tools/affordability-calculator/" className="group flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 transition-all hover:bg-white hover:shadow-sm">
                  <span className="text-xl" aria-hidden="true">🏠</span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-teal-600">Affordability Calculator</p>
                    <p className="text-xs text-slate-500">How much home can you afford?</p>
                  </div>
                </a>
                <a href="/tools/land-transfer-tax-calculator/" className="group flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 transition-all hover:bg-white hover:shadow-sm">
                  <span className="text-xl" aria-hidden="true">📋</span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-teal-600">Land Transfer Tax</p>
                    <p className="text-xs text-slate-500">Provincial &amp; municipal taxes</p>
                  </div>
                </a>
                <a href="/tools/cmhc-insurance-calculator/" className="group flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 transition-all hover:bg-white hover:shadow-sm">
                  <span className="text-xl" aria-hidden="true">🛡️</span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-teal-600">CMHC Calculator</p>
                    <p className="text-xs text-slate-500">Default insurance premiums</p>
                  </div>
                </a>
                <a href="/tools/closing-costs-calculator/" className="group flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 transition-all hover:bg-white hover:shadow-sm">
                  <span className="text-xl" aria-hidden="true">💰</span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-teal-600">Closing Costs</p>
                    <p className="text-xs text-slate-500">Total fees to close your purchase</p>
                  </div>
                </a>
                <a href="/tools/rent-vs-buy-calculator/" className="group flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 transition-all hover:bg-white hover:shadow-sm">
                  <span className="text-xl" aria-hidden="true">⚖️</span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-teal-600">Rent vs Buy</p>
                    <p className="text-xs text-slate-500">Which saves more long-term?</p>
                  </div>
                </a>
                <a href="/tools/stress-test-qualifier/" className="group flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 transition-all hover:bg-white hover:shadow-sm">
                  <span className="text-xl" aria-hidden="true">✅</span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-teal-600">Stress Test Qualifier</p>
                    <p className="text-xs text-slate-500">Check if you qualify at stress rate</p>
                  </div>
                </a>
                <a href="/tools/manulife-one-calculator/" className="group flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 transition-all hover:bg-white hover:shadow-sm">
                  <span className="text-xl" aria-hidden="true">🏦</span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-teal-600">Manulife One</p>
                    <p className="text-xs text-slate-500">All-in-one readvanceable math</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {comparePicks.length > 0 ? (
        <div
          role="region"
          aria-label="Selected lenders to compare"
          className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-white shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="font-bold text-teal-300">Compare ({comparePicks.length}/2):</span>
              {comparePicks.map((pick) => (
                <span
                  key={pick.lender_slug}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white"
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
                <span className="text-xs font-semibold text-emerald-300">
                  {compareSpreadBps === 0 ? "Same rate" : `${compareSpreadBps} bps spread`}
                </span>
              ) : (
                <span className="text-xs text-slate-400">Pick 1 more lender</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setComparePicks([])}
                className="text-xs font-semibold text-slate-400 hover:text-white"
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
                  className="rounded-lg bg-teal-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-teal-400"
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
