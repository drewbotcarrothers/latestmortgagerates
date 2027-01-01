import DataArticle from "@/views/data/DataArticle";
import {
  CITY_FORECASTS,
  HOUSING_FAQS,
  HOUSING_FORECAST_PATH,
  NATIONAL_FORECASTS,
  SCORE_TALLY,
  SCORECARD,
  type ScoreRating,
} from "@/lib/housingForecast2027";

const BADGE: Record<ScoreRating, string> = {
  "Mild up": "bg-emerald-100 text-emerald-800",
  Neutral: "bg-slate-200 text-slate-700",
  "Mild down": "bg-amber-100 text-amber-900",
};

const CARD: Record<ScoreRating, string> = {
  "Mild up": "border-emerald-200",
  Neutral: "border-slate-200",
  "Mild down": "border-amber-200",
};

function Source({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="text-teal-700 hover:underline" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function HousingForecast2027Page({
  videoId = "",
  showFooter = true,
}: {
  videoId?: string;
  showFooter?: boolean;
}) {
  return (
    <DataArticle
      title="Will Canadian home prices go up or down in 2027?"
      lead="Nationally, Canadian home prices are more likely to edge up than fall in 2027, by roughly 1% to 2%. Eight forces on the scorecard roughly offset, with a slight upward tilt. Vancouver, and condos in Toronto, Vancouver and Halifax, can still slip."
      asOf="January 1, 2027"
      currentPath={HOUSING_FORECAST_PATH}
      badge="2027 housing price forecast scorecard"
      showFooter={showFooter}
    >
      <section className="rounded-xl border border-teal-200 bg-white p-5 sm:p-6">
        <p className="text-sm font-medium uppercase tracking-wide text-teal-800">Verdict</p>
        <p className="mt-2 text-2xl font-bold text-slate-900">Modest national gains, about +1% to +2%</p>
        <p className="mt-3">
          Every major national price forecast lined up here points up, from +0.8% to +3.5%. The forecasts published after the October and December rate hikes cluster between 1% and 2%. On November's national average price of about $662,000, a 1% to 2% rise is about $6,600 to $13,200, before inflation of 2.4% in the year to November.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          By{" "}
          <a href="/author/andrew/" className="text-teal-700 hover:underline">
            Andrew
          </a>
          , Latest Mortgage Rates. Last reviewed January 1, 2027.{" "}
          <a href="/editorial-policy/" className="text-teal-700 hover:underline">
            Editorial policy
          </a>
          .
        </p>
      </section>

      <section id="scorecard">
        <h2 className="text-2xl font-bold text-slate-900">The 2027 scorecard</h2>
        <p className="mt-3">
          Each factor is rated mild up, neutral, or mild down for Canadian home prices in 2027. Nothing on the card is a strong up or a strong down.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">{SCORE_TALLY.mildUp} mild up</span>
          <span className="rounded-full bg-slate-200 px-3 py-1 text-slate-700">{SCORE_TALLY.neutral} neutral</span>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900">{SCORE_TALLY.mildDown} mild down</span>
          <span className="rounded-full bg-teal-100 px-3 py-1 text-teal-800">Slight upward tilt</span>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {SCORECARD.map((factor, index) => (
            <article key={factor.id} id={factor.id} className={`rounded-xl border bg-white p-4 shadow-sm ${CARD[factor.rating]}`}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-slate-900">
                  {index + 1}. {factor.name}
                </h3>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${BADGE[factor.rating]}`}>
                  {factor.rating}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{factor.why}</p>
              <p className="mt-3 text-sm font-medium text-slate-900">{factor.keyNumber}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="rates-pricing">
        <h2 className="text-2xl font-bold text-slate-900">Rates: what markets are pricing</h2>
        <p className="mt-3">
          The Bank of Canada policy rate is 2.75% after increases on October 28 and December 9, 2026. The next decision is January 27, 2027. The figures below are what traders are pricing for that meeting. They are not a forecast by this site or by the Bank.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">Kalshi</p>
            <p className="mt-1 text-xs text-slate-500">As of January 1, 2027</p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>Hold: 92%</li>
              <li>Hike 25 bps: 7%</li>
              <li>Cut: under 1%</li>
            </ul>
            <p className="mt-3 text-xs">
              <Source href="https://kalshi.com/markets/kxcbdecisioncanada/bank-of-canada-policy-interest-rate-decision/kxcbdecisioncanada-27jan27">
                Kalshi, January 2027 decision
              </Source>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">Polymarket</p>
            <p className="mt-1 text-xs text-slate-500">As of January 1, 2027</p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>No change: about 93% to 96%</li>
              <li>25 bps increase: about 5% to 7%</li>
            </ul>
            <p className="mt-3 text-xs">
              <Source href="https://polymarket.com/event/bank-of-canada-decision-in-january-2027">
                Polymarket, January 2027 decision
              </Source>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">Bond market</p>
            <p className="mt-1 text-xs text-slate-500">CORRA overnight index swaps, via BlueGamma, as of December 31, 2026</p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>Hold: 91%</li>
              <li>Hike: 9%</li>
            </ul>
            <p className="mt-3 text-xs">
              <Source href="https://www.bluegamma.io/central-banks/central-bank-interest-rate-forecasts/the-bank-of-canada-interest-rate-forecast">
                BlueGamma, Bank of Canada pricing
              </Source>
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm">
          From October 27 to December 30, 2026, this site's average 5-year variable rate for Uninsured (20%+ down) rose from 4.08% to 4.55%. The average 5-year fixed rate for the same borrowers moved from 5.14% to 5.20%. For Insured (under 20% down), the average 5-year variable rose from 3.77% to 4.26%, and the average 5-year fixed eased from 4.74% to 4.69%. Compare today's quotes on the{" "}
          <a href="/rates/variable/" className="text-teal-700 hover:underline">variable rates</a> and{" "}
          <a href="/rates/5-year-fixed/" className="text-teal-700 hover:underline">5-year fixed rates</a> pages, and the published bank rate calls on the{" "}
          <a href="/mortgage-rate-forecast-2027/" className="text-teal-700 hover:underline">2027 mortgage rate forecast</a>.
        </p>
      </section>

      <section id="immigration-plan">
        <h2 className="text-2xl font-bold text-slate-900">Immigration: why the factor is neutral</h2>
        <p className="mt-3">
          Statistics Canada said Canada's population grew 0.1% in the third quarter of 2026, the second-lowest third-quarter growth rate since comparable data began in 1946, mainly because non-permanent residents fell for a fourth straight quarter. The{" "}
          <Source href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/immigration-system/levels/supplementary-immigration-levels-2027-2029.html">
            IRCC 2027–2029 Immigration Levels Plan
          </Source>{" "}
          keeps permanent residents flat at 380,000 a year and cuts new temporary arrivals from 385,000 in 2026 to 370,000 a year. That is why population growth stays near flat, and why this factor is neutral rather than a boost.
        </p>
        <p className="mt-3 text-sm">
          Source:{" "}
          <Source href="https://www150.statcan.gc.ca/n1/daily-quotidien/261216/dq261216a-eng.htm">
            Statistics Canada population estimates, December 16, 2026
          </Source>
          .
        </p>
      </section>

      <section id="forecasts-2026">
        <h2 className="text-2xl font-bold text-slate-900">How the 2026 forecasts held up</h2>
        <p className="mt-3">
          Before trusting a 2027 call, it helps to see how last year's forecasts did. Most were too optimistic, especially on sales. CREA's October figures are its forecast for full-year 2026, not final annual results. Royal LePage's fourth-quarter 2026 figures are its December 2026 estimates.
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 text-left">
              <tr>
                <th className="p-3 font-semibold">Forecaster</th>
                <th className="p-3 font-semibold">Earlier call for 2026</th>
                <th className="p-3 font-semibold">Later reading</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-200 align-top">
                <td className="p-3 font-medium">CREA sales</td>
                <td className="p-3">January 15, 2026: 494,512 sales, up 5.1%</td>
                <td className="p-3">October 16, 2026: 444,530 expected, down 5.2%. About 10% fewer than the January call.</td>
              </tr>
              <tr className="border-t border-slate-200 align-top">
                <td className="p-3 font-medium">CREA average price</td>
                <td className="p-3">January 15, 2026: +2.8%, to $698,881</td>
                <td className="p-3">October 16, 2026: $681,681, up 0.2%. About 2.5% below the January forecast.</td>
              </tr>
              <tr className="border-t border-slate-200 align-top">
                <td className="p-3 font-medium">Royal LePage national</td>
                <td className="p-3">December 9, 2025: +1.0% by Q4 2026, to $823,016</td>
                <td className="p-3">December 2026 estimate of Q4 2026: $804,330, about 2.3% below the forecast.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm">
          Sources:{" "}
          <Source href="https://www.crea.ca/media-hub/news/crea-downgrades-resale-housing-market-forecast-amid-tariff-uncertainty-and-economic-uncertainty/">
            CREA, January 15, 2026
          </Source>
          ;{" "}
          <Source href="https://www.crea.ca/housing-market-stats/canadian-housing-market-stats/quarterly-forecasts/">
            CREA, October 16, 2026
          </Source>
          ;{" "}
          <Source href="https://www.newswire.ca/news-releases/canada-s-housing-market-poised-for-a-reset-in-2026-with-modest-price-growth-and-increased-activity-831278682.html">
            Royal LePage, December 9, 2025
          </Source>
          ;{" "}
          <Source href="https://www.royallepage.ca/en/realestate/royal-lepage-2027-market-survey-forecast/">
            Royal LePage, December 9, 2026
          </Source>
          .
        </p>
      </section>

      <section id="national-forecasts">
        <h2 className="text-2xl font-bold text-slate-900">National 2027 forecasts</h2>
        <p className="mt-3">
          These forecasts do not all measure the same thing. An average price moves when more expensive or cheaper homes happen to sell. A benchmark follows a typical home. Compare the percentages, and read each row with its publication date. Dollar levels are not comparable across publishers.
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 text-left">
              <tr>
                <th className="p-3 font-semibold">Forecaster</th>
                <th className="p-3 font-semibold">Published</th>
                <th className="p-3 font-semibold">Price, 2027</th>
                <th className="p-3 font-semibold">Sales, 2027</th>
                <th className="p-3 font-semibold">Measure</th>
              </tr>
            </thead>
            <tbody>
              {NATIONAL_FORECASTS.map((forecast) => (
                <tr key={forecast.institution} className="border-t border-slate-200 align-top">
                  <td className="p-3">
                    <Source href={forecast.sourceUrl}>{forecast.institution}</Source>
                    <span className="mt-1 block text-xs text-slate-500">{forecast.timing}</span>
                  </td>
                  <td className="p-3 whitespace-nowrap">{forecast.published}</td>
                  <td className="p-3 font-medium">{forecast.price}</td>
                  <td className="p-3">{forecast.sales}</td>
                  <td className="p-3">{forecast.measure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
          {NATIONAL_FORECASTS.filter((forecast) => forecast.note).map((forecast) => (
            <li key={`${forecast.institution}-note`}>
              <span className="font-medium">{forecast.institution}:</span> {forecast.note}{" "}
              <Source href={forecast.sourceUrl}>{forecast.sourceLabel}</Source>, {forecast.published}.
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm">
          Sales forecasts split by date. Before the October 28 hike, CMHC, RBC, TD and CREA expected national sales to rise between 3.4% and 6.7%. After it, Desjardins expected 2.0% more, RE/MAX 1.0% more, and BMO, as reported by Canadian Mortgage Trends, expected sales to fall 2.7%. Canadian Mortgage Trends also reported on December 28, 2026 that CIBC expects only marginal sales growth in 2027, with a stronger rebound in 2028.{" "}
          <Source href="https://www.canadianmortgagetrends.com/newsdesk/2026/12/28/cibc-sees-home-sales-recovery-delayed-until-2028/">
            CIBC summary, December 28, 2026
          </Source>
          .
        </p>
      </section>

      <section id="cities">
        <h2 className="text-2xl font-bold text-slate-900">Cities, condos and detached homes</h2>
        <p className="mt-3">
          A national average hides local markets. Royal LePage figures are December 9, 2026, fourth quarter to fourth quarter. RE/MAX figures are December 2026. CMHC city figures are from the July 22, 2026 outlook, before the hikes, and use CMHC's own metro definitions. Condo and detached columns are Royal LePage.
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 text-left">
              <tr>
                <th className="p-3 font-semibold">City</th>
                <th className="p-3 font-semibold">Royal LePage</th>
                <th className="p-3 font-semibold">RE/MAX</th>
                <th className="p-3 font-semibold">CMHC</th>
                <th className="p-3 font-semibold">Detached</th>
                <th className="p-3 font-semibold">Condo</th>
              </tr>
            </thead>
            <tbody>
              {CITY_FORECASTS.map((city) => (
                <tr key={city.city} className="border-t border-slate-200">
                  <td className="p-3 font-medium whitespace-nowrap">{city.city}</td>
                  <td className="p-3">{city.royalLePage}</td>
                  <td className="p-3">{city.remax}</td>
                  <td className="p-3 whitespace-nowrap">{city.cmhc}</td>
                  <td className="p-3">{city.detached}</td>
                  <td className="p-3">{city.condo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm">
          Nationally, Royal LePage expects detached prices to rise 3.0% and condo prices to rise 0.5%. CREA's October 16, 2026 provincial forecast has less than 1% growth in British Columbia and Ontario, and 1% to 2% in Alberta, Manitoba, Quebec and Nova Scotia. Sources:{" "}
          <Source href="https://www.royallepage.ca/en/realestate/royal-lepage-2027-market-survey-forecast/">Royal LePage, December 9, 2026</Source>
          ;{" "}
          <Source href="https://blog.remax.ca/wp-content/uploads/sites/8/2026/12/REMAX-Canada-2027-Housing-Market-Outlook-Data.pdf">RE/MAX 2027 data table</Source>
          ;{" "}
          <Source href="https://www.cmhc-schl.gc.ca/observer/2026/summer-update-2026-housing-market-outlook">CMHC, July 22, 2026</Source>
          ;{" "}
          <Source href="https://www.crea.ca/files/mls-hpi-data/Forecast_data_Oct_2026.xlsx">CREA forecast data, October 2026</Source>
          .
        </p>
      </section>

      <section id="who-it-affects">
        <h2 className="text-2xl font-bold text-slate-900">What it means for buyers, sellers and renewers</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="font-semibold text-slate-900">Buyers</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
              <li>Waiting for a big national drop is unlikely to pay off in 2027.</li>
              <li>Vancouver, and condos in Toronto, Vancouver and Halifax, may leave more room to negotiate.</li>
              <li>Variable rates are close to half a point higher than before the hikes. Fixed rates have barely changed.</li>
              <li>
                Check{" "}
                <a href="/rates/uninsured/" className="text-teal-700 hover:underline">Uninsured (20%+ down)</a>
                {" "}and{" "}
                <a href="/rates/insured/" className="text-teal-700 hover:underline">Insured (under 20% down)</a>
                {" "}rates, the{" "}
                <a href="/tools/affordability-calculator/" className="text-teal-700 hover:underline">affordability calculator</a>
                , and the{" "}
                <a href="/tools/stress-test-qualifier/" className="text-teal-700 hover:underline">stress test</a>.
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="font-semibold text-slate-900">Sellers</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
              <li>Most markets point to flat or slightly higher prices.</li>
              <li>Condo sellers in the big cities may need to price carefully.</li>
              <li>A Royal LePage survey, as reported in December 2026, said one-third of owners who postponed selling in 2026 plan to list in 2027, so competition could grow.</li>
              <li>
                Price the payment a buyer can carry with the{" "}
                <a href="/tools/mortgage-calculator/" className="text-teal-700 hover:underline">mortgage payment calculator</a>.
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="font-semibold text-slate-900">Renewers</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
              <li>A 1% or 2% national rise will not quickly rebuild lost equity.</li>
              <li>Thin equity can make it harder to switch lenders. Owners who locked in low fixed rates in 2022 could see payments rise sharply.</li>
              <li>
                Use the{" "}
                <a href="/tools/renewal-payment-shock-calculator/" className="text-teal-700 hover:underline">renewal payment shock calculator</a>
                ,{" "}
                <a href="/rates/renewal/" className="text-teal-700 hover:underline">renewal rates</a>
                , and the{" "}
                <a href="/guides/2027-mortgage-renewal-wave/" className="text-teal-700 hover:underline">2027 renewal wave guide</a>.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="dates">
        <h2 className="text-2xl font-bold text-slate-900">Key dates to watch</h2>
        <ul className="mt-4 space-y-3 text-sm">
          <li>
            <span className="font-semibold text-slate-900">January 18, 2027.</span> Statistics Canada releases the Consumer Price Index for December 2026.{" "}
            <Source href="https://www.statcan.gc.ca/o1/en/the-daily/upcoming-releases">StatCan upcoming releases</Source>.
          </li>
          <li>
            <span className="font-semibold text-slate-900">January 19, 2027.</span> CREA releases December sales and price data. CREA's first forecast since the fall hikes is expected in mid-January.{" "}
            <Source href="https://www.crea.ca/housing-market-stats/canadian-housing-market-stats/">CREA housing market stats</Source>.
          </li>
          <li>
            <span className="font-semibold text-slate-900">January 27, 2027.</span> Bank of Canada decision and Monetary Policy Report. Later 2027 decisions: March 3, April 28, June 2, July 21, September 8, October 27 and December 8.{" "}
            <Source href="https://www.bankofcanada.ca/2026/07/bank-canada-publishes-2027-schedule-policy-interest-rate-announcements-other-major-publications/">
              Bank of Canada 2027 schedule
            </Source>
            .
          </li>
          <li>
            <span className="font-semibold text-slate-900">February 1, 2027.</span> The low-ratio mortgage insurance limit rises from $1 million to $1.5 million for eligible first-time buyers or new builds with Uninsured (20%+ down).{" "}
            <Source href="https://www.canada.ca/en/department-finance/news/2026/12/low-ratio-mortgage-insurance-rule-changes.html">
              Department of Finance, December 21, 2026
            </Source>
            .
          </li>
          <li>
            <span className="font-semibold text-slate-900">Later CPI dates.</span> February 16, March 15, April 19, May 17, June 21, July 19, August 16, September 20, October 18, November 15 and December 20, 2027, from the same StatCan calendar.
          </li>
        </ul>
      </section>

      <section id="sources">
        <h2 className="text-2xl font-bold text-slate-900">Sources</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
          <li>
            <Source href="https://www.crea.ca/media-hub/news/canadian-home-sales-and-prices-soften-in-november/">CREA, November 2026 stats, December 15, 2026</Source>
            : national average price $662,124, down 2.8%; MLS Home Price Index down 2.9%; 5.3 months of inventory. This page rounds the average to about $662,000.
          </li>
          <li>
            <Source href="https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/">Bank of Canada, December 9, 2026</Source>
            : policy rate 2.75%; third-quarter growth 2.2%; exports dragged by new U.S. tariffs.
          </li>
          <li>
            <Source href="https://www.bankofcanada.ca/2026/11/staff-analytical-paper-2026-58/">Bank of Canada Staff Analytical Paper 2026-58, November 2026</Source>
            : about 40% of mortgages renew by the end of 2027. A published summary reports that about half of Toronto renewals and about 30% of Vancouver renewals have less equity than at purchase. Those city shares are reported, not taken from the paper's own tables.
          </li>
          <li>
            <Source href="https://www.cmhc-schl.gc.ca/media-newsroom/news-releases/2026/housing-starts-construction-data-november-2026">CMHC housing starts, November 2026</Source>
            .
          </li>
          <li>
            <Source href="https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm">Statistics Canada Labour Force Survey, December 4, 2026</Source>
            .
          </li>
          <li>
            <Source href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates/first-time-home-buyers-gst-hst-rebate/what-rebate.html">Canada Revenue Agency, first-time home buyers' GST/HST rebate</Source>
            .
          </li>
          <li>
            <Source href="https://www.cmhc-schl.gc.ca/professionals/housing-markets-data-and-research/housing-research/consultations/prohibition-purchase-residential-property-non-canadians-act">CMHC, foreign buyer ban</Source>
            , citing the December 16, 2026 extension to January 1, 2029.
          </li>
          <li>
            <Source href="https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages">OSFI minimum qualifying rate</Source>
            .
          </li>
          <li>
            <Source href="https://www.rbc.com/en/economics/canadian-analysis/canadian-housing/housing-affordability/affordability-gains-have-run-their-course-in-canada/">RBC, affordability gains have run their course</Source>
            .
          </li>
          <li>
            <Source href="https://www.cmhc-schl.gc.ca/media-newsroom/news-releases/2026/national-vacancy-rate-reaches-highest-level-since-1997">CMHC rental vacancy, December 8, 2026</Source>
            .
          </li>
          <li>
            Canadian Mortgage Trends reported on December 29, 2026 that BMO Economics says national home prices have fallen 21% from the early 2022 peak.{" "}
            <Source href="https://www.canadianmortgagetrends.com/newsdesk/2026/12/29/toronto-home-price-drop-rivals-1990s-downturn-bmo-says/">CMT, December 29, 2026</Source>
            .
          </li>
        </ul>
      </section>

      {videoId ? (
        <p className="text-sm text-slate-600">The video for this scorecard is below.</p>
      ) : (
        <div hidden data-youtube-slot="pending" />
      )}

      <section className="card-default p-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">2027 housing forecast questions</h2>
        <div className="space-y-4">
          {HOUSING_FAQS.map((faq) => (
            <div key={faq.question}>
              <h3 className="font-semibold text-slate-900 mb-2">{faq.question}</h3>
              <p className="text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        This page is general information, not a mortgage offer and not financial advice. Forecasts are estimates and can change. Rates change quickly, so confirm any rate, qualification rule, or price with the lender or a licensed mortgage professional.
      </p>
    </DataArticle>
  );
}
