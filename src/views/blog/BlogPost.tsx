import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsletterSignup from "@/components/NewsletterSignup";
import RelatedArticles from "@/components/RelatedArticles";
import RelatedTools from "@/components/RelatedTools";
import GlossaryLink from "@/components/GlossaryLink";
import GuideCTA from "@/components/GuideCTA";
import AdUnit from "@/components/AdUnit";
import RateHubLinks from "@/components/RateHubLinks";
import { blogPosts, getPostBySlug, categories, getRecentPosts } from "@/content/blog";
import StrikingDistanceLenderLinks from "@/components/StrikingDistanceLenderLinks";
import { isWeeklyRatePost } from "@/lib/lenderLinks";
import { COMMUNITY_CHART_MARKER } from "@/lib/communityReportCopy";
import DistributionChart from "@/components/community/DistributionChart";
import DumbbellChart from "@/components/community/DumbbellChart";
import WeeklyTrendChart from "@/components/community/WeeklyTrendChart";
import BankGapChart from "@/components/community/BankGapChart";
import DecemberReportCharts from "@/components/community/DecemberReportCharts";
import NovemberReportCharts from "@/components/community/NovemberReportCharts";
import { chartProducts, formatAsOf } from "@/lib/communityRates";
import { DECEMBER_CHART_MARKER, datasetFieldsForDecemberReport } from "@/lib/december2026Report";
import { datasetFieldsForMonthlyReport, NOVEMBER_CHART_MARKER } from "@/lib/november2026Report";
import { YEAR_IN_REVIEW_SLUG, yearInReviewDatasetJsonLd } from "@/lib/yearInReview2026";
import { articleJsonLd, blogDateModified, isMonthlyRateReport } from "@/lib/articleSchema";
import { monthlyReportDatasetJsonLd } from "@/lib/datasetSchema";
import JsonLd from "@/components/JsonLd";
import InsuranceStatusNote from "@/components/InsuranceStatusNote";
import {
  INSURED_UNINSURED_EXPLANATION,
  applyShortInsuranceLabels,
  mentionsInsuredOrUninsured,
} from "@/lib/mortgageTypeCopy";

// Tool mapping for contextual sidebar links
const toolMapping: Record<string, { href: string; icon: string; title: string; description: string }[]> = {
  calculator: [
    { href: "/tools/mortgage-calculator/", icon: "🧮", title: "Payment Calculator", description: "Calculate monthly payments" },
    { href: "/tools/affordability-calculator/", icon: "🏠", title: "Affordability Calculator", description: "How much can you afford?" },
    { href: "/tools/land-transfer-tax-calculator/", icon: "📋", title: "Land Transfer Tax", description: "Calculate closing costs" },
  ],
  rates: [
    { href: "/rates/5-year-fixed/", icon: "📌", title: "5-Year Fixed Rates", description: "Compare locked-in 5-year rates" },
    { href: "/rates/variable/", icon: "📈", title: "Variable Rates", description: "Prime-linked variable rates" },
    { href: "/tools/mortgage-renewal-calculator/", icon: "🔄", title: "Renewal Calculator", description: "Should you renew or switch?" },
  ],
  affordability: [
    { href: "/tools/affordability-calculator/", icon: "🏠", title: "Affordability Calculator", description: "How much house can you afford?" },
    { href: "/tools/cmhc-insurance-calculator/", icon: "🛡️", title: "CMHC Calculator", description: "Calculate insurance premiums" },
    { href: "/tools/closing-costs-calculator/", icon: "💰", title: "Closing Costs", description: "Total costs to buy a home" },
  ],
  renewal: [
    { href: "/tools/mortgage-renewal-calculator/", icon: "🔄", title: "Renewal Calculator", description: "Compare renewal options" },
    { href: "/tools/refinance-calculator/", icon: "📉", title: "Refinance Calculator", description: "Should you refinance?" },
    { href: "/", icon: "📊", title: "Current Rates", description: "Compare today's rates" },
  ],
  firsttime: [
    { href: "/tools/affordability-calculator/", icon: "🏠", title: "Affordability Calculator", description: "What can you afford?" },
    { href: "/tools/stress-test-qualifier/", icon: "✅", title: "Stress Test", description: "Check if you qualify" },
    { href: "/tools/closing-costs-calculator/", icon: "💰", title: "Closing Costs", description: "Cash needed to close" },
  ],
  default: [
    { href: "/tools/mortgage-calculator/", icon: "🧮", title: "Payment Calculator", description: "Calculate monthly payments" },
    { href: "/rates/5-year-fixed/", icon: "📌", title: "5-Year Fixed Rates", description: "See today's best fixed rates" },
    { href: "/tools/affordability-calculator/", icon: "🏠", title: "Affordability Calculator", description: "How much can you afford?" },
  ],
};

function getRelatedTools(post: typeof blogPosts[0]) {
  // Check tags for contextual tools
  if (post.tags.some(tag => tag.toLowerCase().includes('renewal'))) return toolMapping.renewal;
  if (post.tags.some(tag => tag.toLowerCase().includes('first') || tag.toLowerCase().includes('buyer'))) return toolMapping.firsttime;
  if (post.tags.some(tag => tag.toLowerCase().includes('afford'))) return toolMapping.affordability;
  if (post.tags.some(tag => tag.toLowerCase().includes('calculator') || tag.toLowerCase().includes('payment'))) return toolMapping.calculator;
  if (post.category === 'rates' || post.tags.some(tag => tag.toLowerCase().includes('rate'))) return toolMapping.rates;
  return toolMapping.default;
}



function BlogBody({ content }: { content: string }) {
  const labeled = applyShortInsuranceLabels(content);
  const prose = "prose prose-base max-w-none prose-headings:text-slate-900 prose-headings:font-semibold prose-h2:text-xl prose-h3:text-lg prose-p:text-slate-600 prose-p:mb-4 prose-p:leading-relaxed prose-a:text-teal-600 hover:prose-a:text-teal-700 prose-strong:font-semibold prose-strong:text-slate-800 prose-li:text-slate-600 prose-table:border-collapse prose-table:w-full prose-th:bg-slate-100 prose-th:p-3 prose-th:text-left prose-th:text-sm prose-th:font-semibold prose-td:p-3 prose-td:text-sm prose-td:border-t prose-td:border-slate-200 prose-blockquote:border-l-4 prose-blockquote:border-teal-500 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-slate-600";
  const marker = content.includes(DECEMBER_CHART_MARKER)
    ? DECEMBER_CHART_MARKER
    : content.includes(NOVEMBER_CHART_MARKER)
      ? NOVEMBER_CHART_MARKER
      : content.includes(COMMUNITY_CHART_MARKER)
        ? COMMUNITY_CHART_MARKER
        : null;
  const note = mentionsInsuredOrUninsured(labeled) && !labeled.includes(INSURED_UNINSURED_EXPLANATION)
    ? <InsuranceStatusNote className="mb-4" />
    : null;
  if (!marker) {
    return (
      <div id="blog-content">
        {note}
        <div className={prose} dangerouslySetInnerHTML={{ __html: labeled }} />
      </div>
    );
  }
  const [before, after] = labeled.split(marker);
  return (
    <div id="blog-content">
      {note}
      <div className={prose} dangerouslySetInnerHTML={{ __html: before }} />
      <div className="my-8 space-y-8 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        {marker === DECEMBER_CHART_MARKER ? (
          <DecemberReportCharts />
        ) : marker === NOVEMBER_CHART_MARKER ? (
          <NovemberReportCharts />
        ) : (
          <>
            <h2 className="text-xl font-semibold text-slate-900">Reported rates versus posted rates</h2>
            <DumbbellChart products={chartProducts("30d")} />
            <h2 className="text-xl font-semibold text-slate-900">Where 5-year reports land</h2>
            <DistributionChart />
            <h2 className="text-xl font-semibold text-slate-900">Week by week</h2>
            <WeeklyTrendChart />
            <h2 className="text-xl font-semibold text-slate-900">By big bank</h2>
            <BankGapChart />
          </>
        )}
      </div>
      <div className={prose} dangerouslySetInnerHTML={{ __html: after }} />
    </div>
  );
}

function generateStructuredData(post: typeof blogPosts[0]) {
  return {
    ...articleJsonLd({
      type: "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: blogDateModified(post),
      url: `https://latestmortgagerates.ca/blog/${post.slug}/`,
    }),
    articleSection: categories[post.category].label,
    keywords: post.tags.join(", "),
  };
}

export default function BlogPostPage({
  slug,
  contentOverride,
  excerptOverride,
}: {
  slug: string;
  contentOverride?: string;
  excerptOverride?: string;
}) {
  const found = getPostBySlug(slug);
  const post = found
    ? {
        ...found,
        content: contentOverride ?? found.content,
        excerpt: excerptOverride ?? found.excerpt,
      }
    : undefined;
  const recentPosts = getRecentPosts(3).filter(p => p.slug !== slug);
  
  if (!post) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Article Not Found</h1>
            <p className="text-slate-600 mb-6">The article you're looking for doesn't exist.</p>
            <a
              href="/blog/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
            >
              Back to Blog
            </a>
          </div>
        </div>
      </main>
    );
  }
  
  const categoryInfo = categories[post.category];
  
  return (
    <>
      <JsonLd data={generateStructuredData(post)} />
      {isMonthlyRateReport(post.slug) ? (
        <JsonLd
          data={monthlyReportDatasetJsonLd({
            slug: post.slug,
            name: post.title,
            description: post.excerpt,
            ...datasetFieldsForMonthlyReport(post.slug),
            ...datasetFieldsForDecemberReport(post.slug),
          })}
        />
      ) : null}
      {post.slug === YEAR_IN_REVIEW_SLUG ? <JsonLd data={yearInReviewDatasetJsonLd()} /> : null}
      
      <main className="min-h-screen bg-slate-50">
        <Header currentPage="blog" />

        <article className="max-w-4xl mx-auto px-4 py-8">
          <nav className="text-sm text-slate-500 mb-6">
            <a href="/" className="hover:text-slate-700">Home</a>
            <span className="mx-2">/</span>
            <a href="/blog/" className="hover:text-slate-700">Blog</a>
            <span className="mx-2">/</span>
            <span className="text-slate-900">{post.title}</span>
          </nav>

          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-teal-100 text-teal-700 text-sm font-medium rounded-full">
                {categoryInfo.label}
              </span>
              <span className="text-slate-500">{post.readTime} min read</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {post.title}
            </h1>
            
            <p className="text-xl text-slate-600">{post.excerpt}</p>
            
            <div className="flex items-center gap-4 mt-6 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-xl">👤</div>
                <div>
                  <p className="font-medium text-slate-900">
                    <a href="/author/andrew/" className="hover:text-teal-700 hover:underline">Andrew</a>
                  </p>
                  <p className="text-sm text-slate-500">{post.authorTitle}</p>
                </div>
              </div>
              
              <div className="ml-auto text-right">
                <time dateTime={post.date.slice(0, 10)} className="text-slate-600">
                  {formatAsOf(post.date)}
                </time>
                <p className="text-sm text-slate-500">
                  <time dateTime={blogDateModified(post)}>{`Updated ${formatAsOf(blogDateModified(post))}`}</time>
                </p>
              </div>
            </div>
          </header>

          {post.date.startsWith("2025") && (
            <aside className="mb-8 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-amber-950" role="note">
              <p className="font-semibold">This post is from 2025.</p>
              <p className="mt-1 text-sm">
                Mortgage rates have changed since it was published. See the{" "}
                <a href="/" className="font-medium text-teal-800 underline">current rates</a>.
              </p>
            </aside>
          )}

          <div className="aspect-video bg-slate-200 rounded-xl mb-8 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-300 to-slate-400">
              <span className="text-slate-500 text-8xl">📰</span>
            </div>
          </div>

          <BlogBody content={post.content} />

          {isWeeklyRatePost(post.slug) && (
            <StrikingDistanceLenderLinks
              className="mt-10"
              heading="Lender pages from this week's rates"
              intro="The weekly table ranks 5-year fixed quotes. These lender pages show today's fixed, variable, and other terms from the same scrape."
            />
          )}

          <AdUnit format="inArticle" className="my-10" />

          {/* Auto-link glossary terms */}
          <GlossaryLink contentSelector="#blog-content" />

          {/* Related Articles */}
          <RelatedArticles 
            currentSlug={post.slug}
            tags={post.tags}
            category={post.category}
            maxArticles={3}
          />

          {/* Related Tools Sidebar */}
          <div className="mt-12">
            <RelatedTools tools={getRelatedTools(post)} title="Tools Mentioned in This Article" />
          </div>

          <RateHubLinks className="mt-8" />

          <div className="mt-12 pt-8 border-t border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 bg-teal-50 rounded-xl p-6 border border-teal-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Compare Today's Best Rates</h2>
            <p className="text-slate-600 mb-4">
              See how rates from Canada's top lenders compare before your renewal or purchase.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-colors"
              >
                View Current Rates
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a href="/rates/5-year-fixed/" className="inline-flex items-center px-4 py-3 text-teal-800 font-medium hover:underline">
                5-year fixed
              </a>
              <a href="/rates/variable/" className="inline-flex items-center px-4 py-3 text-teal-800 font-medium hover:underline">
                Variable
              </a>
              <a href="/tools/" className="inline-flex items-center px-4 py-3 text-teal-800 font-medium hover:underline">
                Calculators
              </a>
            </div>
          </div>

          <div className="mt-8">
            <GuideCTA variant="compact" utmMedium="cta_compact" utmContent={`blog_${slug}`} />
          </div>

          {recentPosts.length > 0 && (
            <div className="mt-12">
              <h3 className="text-xl font-bold text-slate-900 mb-6">More Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recentPosts.map((recentPost) => (
                  <a
                    key={recentPost.slug}
                    href={`/blog/${recentPost.slug}/`}
                    className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow"
                  >
                    <span className="text-xs font-medium text-teal-600 uppercase">
                      {categories[recentPost.category].label}
                    </span>
                    <h4 className="font-semibold text-slate-900 mt-2 line-clamp-2">
                      {recentPost.title}
                    </h4>
                    <p className="text-sm text-slate-500 mt-2">
                      {recentPost.readTime} min read
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>

        <div className="mx-auto max-w-4xl px-4 pb-12">
          <NewsletterSignup variant="card" />
        </div>

        <Footer />
      </main>
    </>
  );
}
