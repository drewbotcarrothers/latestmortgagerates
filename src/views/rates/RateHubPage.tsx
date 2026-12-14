import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FAQSection from "@/components/FAQSection";
import CalculatorRelatedTools from "@/components/CalculatorRelatedTools";
import RateHubLinks from "@/components/RateHubLinks";
import CompareLinks from "@/components/CompareLinks";
import GuideCTA from "@/components/GuideCTA";
import AdUnit from "@/components/AdUnit";
import EditorialByline, { RATE_HUB_SOURCES } from "@/components/EditorialByline";
import CommunityCallout from "@/components/community/CommunityCallout";
import LenderLogo from "@/components/LenderLogo";
import InsuranceStatusNote from "@/components/InsuranceStatusNote";
import DiscoveryLinks from "@/components/DiscoveryLinks";
import IndexingLinks from "@/components/IndexingLinks";
import RateAnswer from "@/components/RateAnswer";
import KeyTakeawaysTable from "@/components/KeyTakeawaysTable";
import RenewalAlertTrigger from "@/components/RenewalAlertTrigger";
import { publishedRates as ratesData } from "@/lib/publishedRates";
import { rateSnapshot } from "@/lib/rateSnapshot";
import { countsTowardUninsuredHeadline } from "@/lib/uninsuredHeadline";
import { INSURED_SHORT_LABEL, UNINSURED_SHORT_LABEL, mortgageTypeShortLabel } from "@/lib/mortgageTypeCopy";
import { RATE_HUB_CONFIGS, type RateHubSlug } from "@/content/rateHubConfigs";

interface Rate {
  lender_name: string;
  lender_slug: string;
  term_months: number;
  rate_type: string;
  rate: number;
  mortgage_type: string;
  apr?: string | null;
  posted_rate?: number | null;
}

function termLabel(months: number): string {
  return months % 12 === 0 ? `${months / 12}-Year` : `${months}-Month`;
}

export default function RateHubPage({
  hubSlug,
  buildDateIso,
}: {
  hubSlug: RateHubSlug;
  buildDateIso: string;
}) {
  const config = RATE_HUB_CONFIGS[hubSlug];
  const allRates = ratesData as Rate[];

  const filteredRates = allRates.filter((row) => {
    if (config.filter.termMonths && !config.filter.termMonths.includes(row.term_months)) return false;
    if (config.filter.rateType && row.rate_type !== config.filter.rateType) return false;
    if (config.filter.mortgageType && row.mortgage_type !== config.filter.mortgageType) return false;
    if (config.filter.excludeOpen && row.term_months < 12) return false;
    return true;
  });

  const sortedRates = [...filteredRates].sort((a, b) => a.rate - b.rate);
  const featuredSlugs = new Set(config.featuredLenderSlugs ?? []);
  const regionalRates = featuredSlugs.size
    ? sortedRates.filter((row) => featuredSlugs.has(row.lender_slug))
    : [];

  const bestFixed5Insured = sortedRates.find(
    (r) => r.term_months === 60 && r.rate_type === "fixed" && r.mortgage_type === "insured",
  );
  const bestFixed5Uninsured = sortedRates.find(
    (r) => r.term_months === 60 && r.rate_type === "fixed" && countsTowardUninsuredHeadline(r),
  );
  const bestInsured = sortedRates.find((r) => r.mortgage_type === "insured");
  const bestUninsured = sortedRates.find((r) => countsTowardUninsuredHeadline(r));
  const bestVariable = sortedRates.find((r) => r.rate_type === "variable");
  const lenderCount = new Set(filteredRates.map((r) => r.lender_slug)).size;

  const stat1 =
    config.mode === "province"
      ? {
          label: `Best 5-Year Fixed (${INSURED_SHORT_LABEL})`,
          rate: bestFixed5Insured?.rate,
          lender: bestFixed5Insured?.lender_name,
        }
      : {
          label: `Best ${UNINSURED_SHORT_LABEL}`,
          rate: bestUninsured?.rate,
          lender: bestUninsured?.lender_name,
        };

  const stat2 =
    config.mode === "province"
      ? {
          label: `Best 5-Year Fixed (${UNINSURED_SHORT_LABEL})`,
          rate: bestFixed5Uninsured?.rate,
          lender: bestFixed5Uninsured?.lender_name,
        }
      : config.filter.mortgageType === "uninsured"
        ? {
            label: "Best Uninsured Variable",
            rate: bestVariable?.rate,
            lender: bestVariable?.lender_name,
          }
        : {
            label: `Best ${INSURED_SHORT_LABEL}`,
            rate: bestInsured?.rate,
            lender: bestInsured?.lender_name,
          };

  const stat3 =
    config.mode === "province"
      ? {
          label: "Best 5-Year Variable",
          rate: sortedRates.find((r) => r.term_months === 60 && r.rate_type === "variable")?.rate,
          lender: sortedRates.find((r) => r.term_months === 60 && r.rate_type === "variable")?.lender_name,
        }
      : {
          label: "Lenders Tracked",
          valueText: `${lenderCount} lenders`,
          subText: `${filteredRates.length} live quotes`,
        };

  const faqs = config.buildFaqs({
    bestInsuredRate: bestInsured ? `${bestInsured.rate.toFixed(2)}% (${bestInsured.lender_name})` : "see the live table",
    bestUninsuredRate: bestUninsured ? `${bestUninsured.rate.toFixed(2)}% (${bestUninsured.lender_name})` : "see the live table",
    bestVariableRate: bestVariable ? `${bestVariable.rate.toFixed(2)}% (${bestVariable.lender_name})` : "see the live table",
    lenderCount,
  });

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://latestmortgagerates.ca/" },
          { name: config.breadcrumbLabel },
        ]}
      />

      <main className="min-h-screen bg-slate-50">
        <Header currentPage="rates" />

        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-teal-300 mb-4 text-sm">
                <a href="/" className="hover:text-white transition-colors">Home</a>
                <span>/</span>
                <span>{config.breadcrumbLabel}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{config.h1}</h1>
              <p className="text-xl text-slate-300">{config.heroSubtitle(lenderCount)}</p>
              <EditorialByline reviewedIso={buildDateIso} sources={RATE_HUB_SOURCES} tone="onDark" />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <DiscoveryLinks className="mb-6" />
          <IndexingLinks className="mb-6" />
          <RateAnswer focus={config.rateAnswerFocus} />

          {/* Live Headline Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <p className="text-sm text-slate-600">{stat1.label}</p>
              <p className="text-3xl font-bold text-teal-600">
                {stat1.rate != null ? `${stat1.rate.toFixed(2)}%` : "N/A"}
              </p>
              <p className="text-sm text-slate-500">{stat1.lender || "Various lenders"}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <p className="text-sm text-slate-600">{stat2.label}</p>
              <p className="text-3xl font-bold text-teal-600">
                {stat2.rate != null ? `${stat2.rate.toFixed(2)}%` : "N/A"}
              </p>
              <p className="text-sm text-slate-500">{stat2.lender || "Various lenders"}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <p className="text-sm text-slate-600">{stat3.label}</p>
              <p className="text-3xl font-bold text-slate-800">
                {"valueText" in stat3
                  ? stat3.valueText
                  : stat3.rate != null
                    ? `${stat3.rate.toFixed(2)}%`
                    : "N/A"}
              </p>
              <p className="text-sm text-slate-500">
                {"subText" in stat3 ? stat3.subText : stat3.lender || "Various lenders"}
              </p>
            </div>
          </div>

          {/* Primary Action Banner */}
          <div className="bg-teal-50 rounded-lg border border-teal-200 p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{config.ctaHeading}</h2>
                <p className="text-slate-600">{config.ctaBody}</p>
              </div>
              <a
                href={config.ctaHref}
                className="inline-flex items-center justify-center px-6 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition shrink-0"
              >
                {config.ctaLabel}
              </a>
            </div>
          </div>

          <KeyTakeawaysTable
            heading={`${config.breadcrumbLabel}: Key Takeaways`}
            asOfLabel={rateSnapshot.asOfLabel}
            className="mb-8"
            rows={[
              {
                metric: stat1.label,
                value: stat1.rate != null ? `${stat1.rate.toFixed(2)}%` : "N/A",
                context: stat1.lender
                  ? `Lowest published in today's daily audit (${stat1.lender})`
                  : "Daily audited lender feed",
              },
              {
                metric: stat2.label,
                value: stat2.rate != null ? `${stat2.rate.toFixed(2)}%` : "N/A",
                context: stat2.lender
                  ? `Lowest published in today's daily audit (${stat2.lender})`
                  : "Daily audited lender feed",
              },
              {
                metric: stat3.label,
                value:
                  "valueText" in stat3 && stat3.valueText
                    ? stat3.valueText
                    : stat3.rate != null
                      ? `${stat3.rate.toFixed(2)}%`
                      : "N/A",
                context:
                  "subText" in stat3 && stat3.subText
                    ? stat3.subText
                    : stat3.lender || `Audited across ${lenderCount} Canadian lenders`,
              },
            ]}
          />

          {hubSlug === "renewal" && <RenewalAlertTrigger className="mb-8" />}

          {/* Regional / Highlighted Lender Table (for provinces) */}
          {regionalRates.length > 0 && config.regionalHeading ? (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden mb-8">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900">{config.regionalHeading}</h2>
                <p className="text-sm text-slate-600 mt-1">{config.regionalSubtitle}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Lender</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Product</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Rate</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {regionalRates.slice(0, 12).map((rate, i) => (
                      <tr key={`reg-${rate.lender_slug}-${rate.term_months}-${rate.rate_type}-${i}`} className="hover:bg-slate-50">
                        <td className="px-6 py-4">
                          <a href={`/lenders/${rate.lender_slug}/`} className="inline-flex max-w-full hover:opacity-80">
                            <LenderLogo lenderSlug={rate.lender_slug} size="sm" />
                          </a>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-700">
                          {termLabel(rate.term_months)} {rate.rate_type === "fixed" ? "Fixed" : "Variable"}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${rate.mortgage_type === "insured" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-700"}`}>
                            {mortgageTypeShortLabel(rate.mortgage_type)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-teal-600">{rate.rate.toFixed(2)}%</td>
                        <td className="px-6 py-4 text-sm">
                          <a href={`/lenders/${rate.lender_slug}/`} className="text-teal-600 hover:text-teal-700 font-medium">
                            View →
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {/* Full Live Rate Table */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">{config.tableHeading}</h2>
                <span className="text-sm text-slate-500">{sortedRates.length} rates found</span>
              </div>
              <InsuranceStatusNote className="mt-2" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Lender</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Product</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Rate</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {sortedRates.slice(0, 25).map((rate, i) => (
                    <tr key={`${rate.lender_slug}-${rate.term_months}-${rate.rate_type}-${i}`} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <a href={`/lenders/${rate.lender_slug}/`} className="inline-flex max-w-full hover:opacity-80">
                          <LenderLogo lenderSlug={rate.lender_slug} size="sm" />
                        </a>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-700">
                        {termLabel(rate.term_months)} {rate.rate_type === "fixed" ? "Fixed" : "Variable"}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${rate.mortgage_type === "insured" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-700"}`}>
                          {mortgageTypeShortLabel(rate.mortgage_type)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-teal-600">{rate.rate.toFixed(2)}%</td>
                      <td className="px-6 py-4 text-sm">
                        <a href={`/lenders/${rate.lender_slug}/`} className="text-teal-600 hover:text-teal-700 font-medium">
                          View →
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Province / Product Editorial Deep-Dive */}
          <div className="space-y-6 mb-8">
            {config.sections.map((section) => (
              <section key={section.heading} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-3">{section.heading}</h2>
                <div className="space-y-3 text-slate-700 leading-relaxed">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} dangerouslySetInnerHTML={{ __html: p }} />
                  ))}
                </div>
              </section>
            ))}

            {config.cityLinks && config.cityLinks.length > 0 ? (
              <section className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-3">{config.cityLinksHeading}</h2>
                <div className="flex flex-wrap gap-2">
                  {config.cityLinks.map((city) => (
                    <a
                      key={city.href}
                      href={city.href}
                      className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 transition"
                    >
                      {city.label}
                    </a>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <div className="mb-8">
            <GuideCTA variant="compact" utmMedium="cta_compact" utmContent={`rate_${hubSlug}`} />
          </div>

          <RateHubLinks currentHref={`/rates/${hubSlug}/`} className="mb-8" />

          <CompareLinks
            title="Compare lenders and mortgage types"
            description="See how Canada's banks, credit unions, and digital lenders stack up side by side."
            className="mb-8"
          />

          <CommunityCallout className="mb-8" />
          <AdUnit format="display" className="mb-8" />
          <FAQSection faqs={faqs} />
          <CalculatorRelatedTools showRateHubs={false} />
        </div>

        <Footer />
      </main>
    </>
  );
}
