import { october2026Report } from "../lib/communityReportCopy";
import { november2026Report } from "../lib/november2026Report";
import { bondYieldsBlogPost } from "../lib/bondYieldArticle";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorTitle: string;
  date: string;
  /** Last substantive update. Monthly rate reports use the data as-of date. */
  updatedDate?: string;
  category: 'rates' | 'news' | 'guides' | 'market';
  tags: string[];
  readTime: number;
  featured: boolean;
  image: string;
  /** Omit from the sitemap and send noindex,follow. Weekly roundups are also auto-noindexed except the latest week. */
  noIndex?: boolean;
}

const novemberReport = november2026Report();
const octoberReport = october2026Report();
const bondPost = bondYieldsBlogPost();

export const blogPosts: BlogPost[] = [
  {
    slug: "best-5-year-fixed-rates-week-49-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week (Nov 30–Dec 6, 2026)",
    excerpt: "The lowest 5-year fixed quotes among 23 Canadian lenders this week start at 4.39% (True North Mortgage), from our November 30, 2026 scrape.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for November 30 - December 6, 2026 (ISO week 49). Figures below come from our November 30, 2026 scrape (<code>rates.json</code> on the site; last updated 2026-11-30 10:49 UTC; 216 rates, 24 lenders). The rate rows match <code>data/rates.json</code> in the site repository and the live rate file. For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<p class="mb-4">Twenty-three lenders have a 5-year fixed quote in this scrape, and those 23 are the ranking below. Comparisons are against the figures in the <a href="/blog/best-5-year-fixed-rates-week-48-2026/" class="text-teal-600 hover:underline font-medium">week-48 post</a> (November 23 scrape). That post ranked these same 23 lenders. Laurentian Bank still has no rows in this scrape. Vancity is in this scrape and still has no 5-year fixed row. Those two lenders stay out of this week's average and out of the raised, cut, and unchanged counts. National Bank of Canada's 5-year fixed row is unchanged at 5.14% Uninsured (20%+ down) versus that post. Its 5-year variable row in this scrape is 4.35% Uninsured (20%+ down), the same figure the week-48 post cited. RFA Bank's 5-year fixed rows are 4.74% Insured (under 20% down), 4.74% insurable (LTV ≤ 65%), and 5.29% Uninsured (20%+ down). The ranking uses the insured 4.74% quote. The week-48 post ranked RFA Bank on that same insured 4.74% quote, and the uninsured 5.29% quote is unchanged.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for second</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for second</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">4</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for fourth</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">4</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for fourth</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="mb-4">Second place is a two-way tie, so the table lists both lenders at 4.44% Insured (under 20% down). Alphabetical order is Butler Mortgage, then nesto. That tie means the next rank is fourth: CMLS Financial and Wealthsimple, tied at 4.49% Insured (under 20% down). Alphabetical order is CMLS Financial, then Wealthsimple. Coast Capital Savings is the next quote, at 4.60% Insured (under 20% down). Week over week versus the 23 lenders that have a 5-year fixed quote both here and in the <a href="/blog/best-5-year-fixed-rates-week-48-2026/" class="text-teal-600 hover:underline font-medium">week-48 post</a> (November 23 scrape), one raised its best 5-year fixed quote, none cut, and the other 22 were unchanged. The average of this week's 23 best-per-lender quotes is 4.86%. The week-48 post reported 4.85% across these same 23 lenders.</p>

<p class="mb-4">True North Mortgage is unchanged at 4.39% Insured (under 20% down) and has the lowest quote. Butler Mortgage and nesto are unchanged at 4.44% Insured (under 20% down). CMLS Financial and Wealthsimple are unchanged at 4.49% Insured (under 20% down). Coast Capital Savings is unchanged at 4.60% Insured (under 20% down). ATB Financial rose 0.30 percentage points, from 4.34% to 4.64% Insured (under 20% down). The week-48 post had that 4.34% quote as the lowest. Our daily rate history shows the lowest insured 5-year fixed was ATB Financial at 4.34% through November 27, then True North Mortgage at 4.39% on November 28, November 29, and November 30. Every other best-per-lender quote in the week-48 table is unchanged. Manulife's posted 5-year fixed in this scrape is 5.59%, TD's posted 5-year fixed is 6.14%, and CIBC's is 6.49%, the same posted figures cited in the week-48 post.</p>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (23 lenders, best quote each):</span> 4.39% – 5.59%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of those best-per-lender quotes:</span> 4.86% (4.85% across these same 23 lenders in the week-48 post)</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.14%, CIBC 6.49%, Manulife 5.59%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same November 30 scrape is <strong>3.60%</strong> Insured (under 20% down) at <a href="/lenders/butlermortgage/" class="text-teal-700 hover:underline font-medium">Butler Mortgage</a>. The <a href="/blog/best-5-year-fixed-rates-week-48-2026/" class="text-teal-700 hover:underline font-medium">week-48 post</a> (November 23 scrape) listed that same 3.60% quote. Next is <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a> at <strong>3.70%</strong> Insured (under 20% down), the same figure as that post. <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a> is <strong>3.71%</strong> Insured (under 20% down), with an LTV of 0-65%. That post listed nesto at 3.66% Insured (under 20% down). <a href="/lenders/truenorth/" class="text-teal-700 hover:underline font-medium">True North Mortgage</a> is <strong>3.74%</strong> Insured (under 20% down), and <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a> is <strong>3.79%</strong> Insured (under 20% down). Those two quotes match the week-48 post. The lowest Uninsured (20%+ down) 5-year variable in this scrape is <strong>3.94%</strong> at True North Mortgage. Meridian's Uninsured (20%+ down) 5-year variable is 3.99%. Both match the week-48 post. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a> and the <a href="/rate-changes/" class="text-teal-700 hover:underline font-medium">rate-change tracker</a>.</p>
  <p class="text-sm text-slate-600">The October 28, 2026 announcement raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-700 hover:underline font-medium">October 2026 recap</a> and the <a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" class="text-teal-700 hover:underline font-medium">October 28 press release</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Lowest fixed quote by term</h2>

<p class="mb-4">Lowest fixed quote in the same November 30 scrape for each common term. The 5-year row is the same True North Mortgage quote as above. The 1-year, 2-year, 4-year, 7-year, and 10-year rows match the <a href="/blog/best-5-year-fixed-rates-week-48-2026/" class="text-teal-600 hover:underline font-medium">week-48 post</a> term table (November 23 scrape): True North Mortgage at 4.49% Insured (under 20% down), Butler Mortgage at 4.44% Insured (under 20% down), TD Bank at 4.25% Uninsured (20%+ down), Tangerine at 5.14% Uninsured (20%+ down), and Tangerine at 5.19% Uninsured (20%+ down). The 3-year low is Meridian Credit Union at 4.37% Insured (under 20% down). That post listed ATB Financial at 4.29% Insured (under 20% down). ATB Financial's 3-year fixed in this scrape is 4.59% Insured (under 20% down).</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Term</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.37%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.25%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">7-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">10-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">All 23 lenders this week</h2>

<p class="mb-4">Best 5-year fixed quote per lender from the same November 30 scrape. The ranking uses the lowest quote per lender. Where Insured (under 20% down) and another label share that low, the table shows Insured (under 20% down). Type is the product in that row. Equal rates keep alphabetical order: Butler Mortgage and nesto share 4.44%; CMLS Financial and Wealthsimple share 4.49%; Alterna Bank and Meridian Credit Union share 4.69%; First National, Home Trust, and Royal Bank of Canada share 4.84%; Bank of Montreal, Canadian Imperial Bank of Commerce, and Manulife Bank share 4.99%. TD Bank's Insured (under 20% down) and Uninsured (20%+ down) rows are both 5.29%; the table shows Insured (under 20% down). Butler Mortgage rates in this scrape are labeled insured. nesto's 4.44% row is labeled insured, with an LTV of 0-65%. RFA Bank's insured and insurable rows are both 4.74%; the table shows Insured (under 20% down).</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">6</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.60%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">7</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.64%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">8</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">9</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">10</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.74%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">11</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">12</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">13</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rbc/" class="text-teal-600 hover:underline">Royal Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">14</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/bmo/" class="text-teal-600 hover:underline">Bank of Montreal</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">15</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cibc/" class="text-teal-600 hover:underline">Canadian Imperial Bank of Commerce</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">16</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/manulife/" class="text-teal-600 hover:underline">Manulife Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">17</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.04%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">18</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/desjardins/" class="text-teal-600 hover:underline">Desjardins</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.09%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">19</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nationalbank/" class="text-teal-600 hover:underline">National Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">20</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.15%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">21</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">22</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/simplii/" class="text-teal-600 hover:underline">Simplii Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">23</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/equitable/" class="text-teal-600 hover:underline">Equitable Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.39% (best 5-year fixed): <strong>$2,737/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,346/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $609</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $36,540</li>
  </ul>
  <p class="text-sm mt-3">The best quote in this scrape is 4.39%. The CIBC posted rate is the same 6.49% figure as the week-48 post, which estimated the payment at its 4.34% best quote. Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a> or the <a href="/guides/mortgage-stress-test/" class="text-teal-700 hover:underline font-medium">mortgage stress test guide</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest <strong>Insured (under 20% down)</strong> 5-year fixed is True North Mortgage at 4.39%. Next are Butler Mortgage and nesto at 4.44%, then CMLS Financial and Wealthsimple at 4.49%, then Coast Capital Savings at 4.60%, then ATB Financial at 4.64%. Butler Mortgage rates in this scrape are labeled insured. nesto's 4.44% row is labeled insured, with an LTV of 0-65%. True North Mortgage, Butler Mortgage, nesto, CMLS Financial, Wealthsimple, and Coast Capital Savings match the week-48 post. ATB Financial was 4.34% Insured (under 20% down) in that post.</p>

<p class="mb-4">The lowest <strong>Uninsured (20%+ down)</strong> 5-year fixed quote is True North Mortgage at 4.59%. The week-48 post listed ATB Financial and True North Mortgage tied at 4.59%. ATB Financial is 4.89% Uninsured (20%+ down) in this scrape, 0.30 percentage points above that 4.59% quote. Our daily rate history shows the lowest uninsured 5-year fixed was ATB Financial at 4.59% through November 27 and True North Mortgage at 4.59% from November 28 through November 30. Next is Meridian Credit Union at 4.76%, the same figure as that post, then First National at 4.84%, which is the 4.84% Uninsured (20%+ down) quote in the week-48 table. Coast Capital Savings is 4.88% Uninsured (20%+ down). nesto is 4.94% Uninsured (20%+ down), with an LTV of 65-80%. Alterna Bank, Manulife Bank, and Tangerine are at 5.04% Uninsured (20%+ down). Alterna Bank and Tangerine were tied at 5.04% in the week-48 post. Desjardins is 5.09% Uninsured (20%+ down), the same figure as the week-48 post. RFA Bank's Uninsured (20%+ down) 5-year fixed is 5.29%, also unchanged versus that post. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Insured (under 20% down) pricing when the down payment is under 20%, or Uninsured (20%+ down) pricing at 20% or more</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market. The October 28, 2026 Bank of Canada decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 28 recap</a>. The lowest 5-year variable in this scrape is 3.60% Insured (under 20% down) at Butler Mortgage, the same quote as the week-48 post. Wealthsimple is 3.70% Insured (under 20% down), also unchanged. nesto is 3.71% Insured (under 20% down); the week-48 post listed 3.66%. Those variable quotes will move if prime moves after a future overnight-rate change. The <a href="/guides/fixed-vs-variable-mortgage-2026/" class="text-teal-600 hover:underline font-medium">fixed versus variable guide</a> walks through that choice. The <a href="/guides/bank-of-canada-rate-and-your-mortgage/" class="text-teal-600 hover:underline font-medium">Bank of Canada and your mortgage</a> guide separates the overnight rate, prime, and a fixed quote.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers. If a renewal is coming up, the <a href="/guides/2026-mortgage-renewal-playbook/" class="text-teal-600 hover:underline font-medium">2026 mortgage renewal playbook</a> walks through the timeline, and <a href="/guides/negotiate-mortgage-rate/" class="text-teal-600 hover:underline font-medium">how much below posted you can negotiate</a> is the conversation with the lender. Rates self-reported by Canadian borrowers online are aggregated on the <a href="/real-mortgage-rates/" class="text-teal-600 hover:underline font-medium">real mortgage rates</a> page. The <a href="/blog/below-the-line-mortgage-rate-report-november-2026/" class="text-teal-600 hover:underline font-medium">November 2026 below-the-line report</a> covers those reported rates for October 2026. To place one renewal offer on that distribution, use the <a href="/tools/renewal-offer-checker/" class="text-teal-600 hover:underline font-medium">renewal offer checker</a>.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-11-30",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 5,
    featured: true,
    image: "/blog/best-rates-week-39-2026.jpg"
  },
  {
    slug: "best-5-year-fixed-rates-week-48-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week (Nov 23–29, 2026)",
    excerpt: "The lowest 5-year fixed quotes among 23 Canadian lenders this week start at 4.34% (ATB Financial), from our November 23, 2026 scrape.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for November 23 - November 29, 2026 (ISO week 48). Figures below come from our November 23, 2026 scrape (<code>rates.json</code> on the site; last updated 2026-11-23 10:48 UTC; 218 rates, 24 lenders). The rate rows match <code>data/rates.json</code> in the site repository. For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<p class="mb-4">Twenty-three lenders have a 5-year fixed quote in this scrape, and those 23 are the ranking below. Comparisons are against the figures in the <a href="/blog/best-5-year-fixed-rates-week-47-2026/" class="text-teal-600 hover:underline font-medium">week-47 post</a> (November 16 scrape). That post ranked these same 23 lenders. Laurentian Bank still has no rows in this scrape. Vancity is in this scrape and still has no 5-year fixed row. Those two lenders stay out of this week's average and out of the raised, cut, and unchanged counts. National Bank of Canada's 5-year fixed row is unchanged at 5.14% Uninsured (20%+ down) versus that post. Its 5-year variable row in this scrape is 4.35% Uninsured (20%+ down), the same figure the week-47 post cited. RFA Bank's 5-year fixed rows are 4.74% Insured (under 20% down), 4.74% insurable (LTV ≤ 65%), and 5.29% Uninsured (20%+ down). The ranking uses the insured 4.74% quote. The week-47 post ranked RFA Bank on that same insured 4.74% quote, and the uninsured 5.29% quote is unchanged.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Alberta financial</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for fifth</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for fifth</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="mb-4">Third place is a two-way tie, so the table lists both lenders at 4.44% Insured (under 20% down). Alphabetical order is Butler Mortgage, then nesto. Fifth place is a two-way tie at 4.49% Insured (under 20% down), so the table also lists CMLS Financial and Wealthsimple rather than stopping at five names. Alphabetical order is CMLS Financial, then Wealthsimple. Coast Capital Savings is the next quote, at 4.60% Insured (under 20% down). Week over week versus the 23 lenders that have a 5-year fixed quote both here and in the <a href="/blog/best-5-year-fixed-rates-week-47-2026/" class="text-teal-600 hover:underline font-medium">week-47 post</a> (November 16 scrape), one raised its best 5-year fixed quote, none cut, and the other 22 were unchanged. The average of this week's 23 best-per-lender quotes is 4.85%. The week-47 post reported 4.84% across these same 23 lenders.</p>

<p class="mb-4">ATB Financial is unchanged at 4.34% Insured (under 20% down) and still has the lowest quote. True North Mortgage is unchanged at 4.39% Insured (under 20% down). Butler Mortgage and nesto are unchanged at 4.44% Insured (under 20% down). CMLS Financial and Wealthsimple are unchanged at 4.49% Insured (under 20% down). Coast Capital Savings rose 0.07 percentage points, from 4.53% to 4.60% Insured (under 20% down). Every other best-per-lender quote in the week-47 table is unchanged. Manulife's posted 5-year fixed in this scrape is 5.59%, TD's posted 5-year fixed is 6.14%, and CIBC's is 6.49%, the same posted figures cited in the week-47 post.</p>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (23 lenders, best quote each):</span> 4.34% – 5.59%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of those best-per-lender quotes:</span> 4.85% (4.84% across these same 23 lenders in the week-47 post)</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.14%, CIBC 6.49%, Manulife 5.59%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same November 23 scrape is <strong>3.60%</strong> Insured (under 20% down) at <a href="/lenders/butlermortgage/" class="text-teal-700 hover:underline font-medium">Butler Mortgage</a>. The <a href="/blog/best-5-year-fixed-rates-week-47-2026/" class="text-teal-700 hover:underline font-medium">week-47 post</a> (November 16 scrape) listed that same 3.60% quote. Next are <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a> at <strong>3.66%</strong> Insured (under 20% down), <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a> at <strong>3.70%</strong> Insured (under 20% down), and <a href="/lenders/truenorth/" class="text-teal-700 hover:underline font-medium">True North Mortgage</a> at <strong>3.74%</strong> Insured (under 20% down). <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a> is <strong>3.79%</strong> Insured (under 20% down). Those four quotes match the week-47 post. The lowest Uninsured (20%+ down) 5-year variable in this scrape is <strong>3.94%</strong> at True North Mortgage. Meridian's Uninsured (20%+ down) 5-year variable is 3.99%. Both match the week-47 post. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a> and the <a href="/rate-changes/" class="text-teal-700 hover:underline font-medium">rate-change tracker</a>.</p>
  <p class="text-sm text-slate-600">The October 28, 2026 announcement raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-700 hover:underline font-medium">October 2026 recap</a> and the <a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" class="text-teal-700 hover:underline font-medium">October 28 press release</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Lowest fixed quote by term</h2>

<p class="mb-4">Lowest fixed quote in the same November 23 scrape for each common term. The 5-year row is the same ATB Financial quote as above. Every row matches the <a href="/blog/best-5-year-fixed-rates-week-47-2026/" class="text-teal-600 hover:underline font-medium">week-47 post</a> term table (November 16 scrape): True North Mortgage at 4.49% Insured (under 20% down), Butler Mortgage at 4.44% Insured (under 20% down), ATB Financial at 4.29% Insured (under 20% down), TD Bank at 4.25% Uninsured (20%+ down), ATB Financial at 4.34% Insured (under 20% down), Tangerine at 5.14% Uninsured (20%+ down), and Tangerine at 5.19% Uninsured (20%+ down).</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Term</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.25%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">7-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">10-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">All 23 lenders this week</h2>

<p class="mb-4">Best 5-year fixed quote per lender from the same November 23 scrape. The ranking uses the lowest quote per lender. Where Insured (under 20% down) and another label share that low, the table shows Insured (under 20% down). Type is the product in that row. Equal rates keep alphabetical order: Butler Mortgage and nesto share 4.44%; CMLS Financial and Wealthsimple share 4.49%; Alterna Bank and Meridian Credit Union share 4.69%; First National, Home Trust, and Royal Bank of Canada share 4.84%; Bank of Montreal, Canadian Imperial Bank of Commerce, and Manulife Bank share 4.99%. TD Bank's Insured (under 20% down) and Uninsured (20%+ down) rows are both 5.29%; the table shows Insured (under 20% down). Butler Mortgage rates in this scrape are labeled insured. nesto's 4.44% row is labeled insured, with an LTV of 0-65%. RFA Bank's insured and insurable rows are both 4.74%; the table shows Insured (under 20% down).</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">6</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">7</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.60%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">8</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">9</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">10</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.74%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">11</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">12</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">13</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rbc/" class="text-teal-600 hover:underline">Royal Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">14</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/bmo/" class="text-teal-600 hover:underline">Bank of Montreal</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">15</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cibc/" class="text-teal-600 hover:underline">Canadian Imperial Bank of Commerce</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">16</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/manulife/" class="text-teal-600 hover:underline">Manulife Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">17</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.04%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">18</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/desjardins/" class="text-teal-600 hover:underline">Desjardins</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.09%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">19</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nationalbank/" class="text-teal-600 hover:underline">National Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">20</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.15%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">21</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured (under 20% down)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">22</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/simplii/" class="text-teal-600 hover:underline">Simplii Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">23</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/equitable/" class="text-teal-600 hover:underline">Equitable Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (20%+ down)</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.34% (best 5-year fixed): <strong>$2,723/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,346/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $623</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $37,380</li>
  </ul>
  <p class="text-sm mt-3">The best quote and the CIBC posted rate are the same figures as the week-47 post, so this estimate matches that post. Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a> or the <a href="/guides/mortgage-stress-test/" class="text-teal-700 hover:underline font-medium">mortgage stress test guide</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest <strong>Insured (under 20% down)</strong> 5-year fixed is ATB Financial at 4.34%. Next is True North Mortgage at 4.39%, then Butler Mortgage and nesto at 4.44%, then CMLS Financial and Wealthsimple at 4.49%, then Coast Capital Savings at 4.60%. Butler Mortgage rates in this scrape are labeled insured. nesto's 4.44% row is labeled insured, with an LTV of 0-65%. ATB Financial, True North Mortgage, Butler Mortgage, nesto, CMLS Financial, and Wealthsimple match the week-47 post. Coast Capital Savings was 4.53% Insured (under 20% down) in that post.</p>

<p class="mb-4">The lowest <strong>Uninsured (20%+ down)</strong> 5-year fixed quotes are ATB Financial and True North Mortgage, tied at 4.59%. The week-47 post listed both at 4.59%. Next is Meridian Credit Union at 4.76%, the same figure as that post, then First National at 4.84%, which is the 4.84% Uninsured (20%+ down) quote in the week-47 table. Coast Capital Savings is 4.88% Uninsured (20%+ down). nesto is 4.94% Uninsured (20%+ down), with an LTV of 65-80%. Alterna Bank and Tangerine are tied at 5.04% Uninsured (20%+ down). Tangerine's 5.04% quote is the figure in the week-47 table. Desjardins is 5.09% Uninsured (20%+ down), the same figure as the week-47 post. RFA Bank's Uninsured (20%+ down) 5-year fixed is 5.29%, also unchanged versus that post. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Insured (under 20% down) pricing when the down payment is under 20%, or Uninsured (20%+ down) pricing at 20% or more</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market. The October 28, 2026 Bank of Canada decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 28 recap</a>. Variable rates in this scrape match the week-47 post (best 5-year variable 3.60% Insured (under 20% down) at Butler Mortgage; nesto 3.66% Insured (under 20% down); Wealthsimple 3.70% Insured (under 20% down)), and they will move if prime moves after a future overnight-rate change. The <a href="/guides/fixed-vs-variable-mortgage-2026/" class="text-teal-600 hover:underline font-medium">fixed versus variable guide</a> walks through that choice. The <a href="/guides/bank-of-canada-rate-and-your-mortgage/" class="text-teal-600 hover:underline font-medium">Bank of Canada and your mortgage</a> guide separates the overnight rate, prime, and a fixed quote.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers. If a renewal is coming up, the <a href="/guides/2026-mortgage-renewal-playbook/" class="text-teal-600 hover:underline font-medium">2026 mortgage renewal playbook</a> walks through the timeline, and <a href="/guides/negotiate-mortgage-rate/" class="text-teal-600 hover:underline font-medium">how much below posted you can negotiate</a> is the conversation with the lender. Rates self-reported by Canadian borrowers online are aggregated on the <a href="/real-mortgage-rates/" class="text-teal-600 hover:underline font-medium">real mortgage rates</a> page. The <a href="/blog/below-the-line-mortgage-rate-report-november-2026/" class="text-teal-600 hover:underline font-medium">November 2026 below-the-line report</a> covers those reported rates for October 2026. To place one renewal offer on that distribution, use the <a href="/tools/renewal-offer-checker/" class="text-teal-600 hover:underline font-medium">renewal offer checker</a>.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-11-23",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 5,
    featured: true,
    image: "/blog/best-rates-week-39-2026.jpg"
  },
  {
    slug: "best-5-year-fixed-rates-week-47-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week: Nov 16–22, 2026",
    excerpt: "The lowest 5-year fixed quotes among 23 Canadian lenders this week start at 4.34% (ATB Financial), from our November 16, 2026 scrape.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for November 16 - November 22, 2026 (ISO week 47). Figures below come from our November 16, 2026 scrape (<code>rates.json</code> on the site; last updated 2026-11-16 10:54 UTC; 218 rates, 24 lenders). The rate rows match <code>data/rates.json</code> in the site repository. For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<p class="mb-4">Twenty-three lenders have a 5-year fixed quote in this scrape, and those 23 are the ranking below. Comparisons are against the figures in the <a href="/blog/best-5-year-fixed-rates-week-45-2026/" class="text-teal-600 hover:underline font-medium">week-45 post</a> (November 2 scrape). That post ranked 25 lenders. Laurentian Bank, listed there at 5.19% uninsured, has no rows in this scrape. Vancity is in this scrape and has no 5-year fixed row; the week-45 post ranked Vancity at 4.79% insured. Those two lenders are left out of this week's average and out of the raised, cut, and unchanged counts. National Bank of Canada's 5-year fixed row is unchanged at 5.14% uninsured versus that post. Its 5-year variable row in this scrape is 4.35% uninsured, the same figure the week-45 post cited. RFA Bank's 5-year fixed rows are 4.74% insured, 4.74% insurable (LTV ≤ 65%), and 5.29% uninsured. The ranking uses the insured 4.74% quote. The week-45 post ranked RFA Bank on the insured 4.89% quote. The uninsured 5.29% quote is unchanged.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Alberta financial</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for fifth</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for fifth</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="mb-4">Third place is a two-way tie, so the table lists both lenders at 4.44% insured. Alphabetical order is Butler Mortgage, then nesto. Fifth place is a two-way tie at 4.49% insured, so the table also lists CMLS Financial and Wealthsimple rather than stopping at five names. Alphabetical order is CMLS Financial, then Wealthsimple. Coast Capital Savings is the next quote, at 4.53% insured. Week over week versus the 23 lenders that have a 5-year fixed quote both here and in the <a href="/blog/best-5-year-fixed-rates-week-45-2026/" class="text-teal-600 hover:underline font-medium">week-45 post</a> (November 2 scrape), four raised their best 5-year fixed quote, six cut, and the other 13 were unchanged. The average of this week's 23 best-per-lender quotes is 4.84%. The week-45 post reported 4.86% across its 25 lenders. The average of the week-45 quotes for these same 23 lenders is 4.85%.</p>

<p class="mb-4">ATB Financial is unchanged at 4.34% insured and still has the lowest quote. True North Mortgage fell 0.10 percentage points, from 4.49% to 4.39% insured. Butler Mortgage is unchanged at 4.44% insured. nesto fell 0.15 points, from 4.59% to 4.44% insured. CMLS Financial and Wealthsimple are unchanged at 4.49% insured. Coast Capital Savings fell 0.09 points, from 4.62% to 4.53% insured. Home Trust rose 0.35 points, from 4.49% to 4.84% insured. Meridian Credit Union rose 0.10 points, from 4.59% to 4.69% insured. RFA Bank's insured quote fell 0.15 points, from 4.89% to 4.74%. First National fell 0.15 points, from 4.99% to 4.84% uninsured. Manulife Bank rose 0.10 points, from 4.89% to 4.99% insured. Desjardins rose 0.10 points, from 4.99% to 5.09% uninsured. TD Bank fell 0.10 points, from 5.39% to 5.29% insured. Manulife's posted 5-year fixed in this scrape is 5.59%, TD's posted 5-year fixed is 6.14%, and CIBC's is 6.49%, the same posted figures cited in the week-45 post.</p>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (23 lenders, best quote each):</span> 4.34% – 5.59%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of those best-per-lender quotes:</span> 4.84% (4.86% across 25 lenders in the week-45 post; 4.85% for these same 23 lenders in that post)</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.14%, CIBC 6.49%, Manulife 5.59%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same November 16 scrape is <strong>3.60%</strong> insured at <a href="/lenders/butlermortgage/" class="text-teal-700 hover:underline font-medium">Butler Mortgage</a>. The <a href="/blog/best-5-year-fixed-rates-week-45-2026/" class="text-teal-700 hover:underline font-medium">week-45 post</a> (November 2 scrape) listed Butler Mortgage at 3.50% insured. Next are <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a> at <strong>3.66%</strong> insured, the same figure as that post, <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a> at <strong>3.70%</strong> insured (3.45% in that post, which was the lowest 5-year variable then), and <a href="/lenders/truenorth/" class="text-teal-700 hover:underline font-medium">True North Mortgage</a> at <strong>3.74%</strong> insured. <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a> is <strong>3.79%</strong> insured; the week-45 post listed Meridian at 3.69% insured. The lowest uninsured 5-year variable in this scrape is <strong>3.94%</strong> at True North Mortgage. Meridian's uninsured 5-year variable is 3.99%, compared with 3.89% in the week-45 post, where that 3.89% quote was the lowest uninsured 5-year variable. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a> and the <a href="/rate-changes/" class="text-teal-700 hover:underline font-medium">rate-change tracker</a>.</p>
  <p class="text-sm text-slate-600">The October 28, 2026 announcement raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-700 hover:underline font-medium">October 2026 recap</a> and the <a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" class="text-teal-700 hover:underline font-medium">October 28 press release</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Lowest fixed quote by term</h2>

<p class="mb-4">Lowest fixed quote in the same November 16 scrape for each common term. The 5-year row is the same ATB Financial quote as above. The 3-year, 4-year, 5-year, and 10-year lows match the <a href="/blog/best-5-year-fixed-rates-week-45-2026/" class="text-teal-600 hover:underline font-medium">week-45 post</a> term table (November 2 scrape): ATB Financial at 4.29% insured, TD Bank at 4.25% uninsured, ATB Financial at 4.34% insured, and Tangerine at 5.19% uninsured. The 2-year low is Butler Mortgage at 4.44% insured; that post listed Butler Mortgage at 4.34% insured. The 1-year low is True North Mortgage at 4.49% insured. That post listed Vancity at 4.35% insured, and Vancity has no 1-year fixed row in this scrape. The 7-year low is Tangerine at 5.14% uninsured. That post listed Vancity at 4.97% uninsured, and Vancity has no 7-year fixed row in this scrape.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Term</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.25%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">7-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">10-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">All 23 lenders this week</h2>

<p class="mb-4">Best 5-year fixed quote per lender from the same November 16 scrape. The ranking uses the lowest quote per lender. Where insured and another label share that low, the table shows insured. Type is the product in that row (insured or uninsured). Equal rates keep alphabetical order: Butler Mortgage and nesto share 4.44%; CMLS Financial and Wealthsimple share 4.49%; Alterna Bank and Meridian Credit Union share 4.69%; First National, Home Trust, and Royal Bank of Canada share 4.84%; Bank of Montreal, Canadian Imperial Bank of Commerce, and Manulife Bank share 4.99%. TD Bank's insured and uninsured rows are both 5.29%; the table shows insured. Butler Mortgage rates in this scrape are labeled insured. nesto's 4.44% row is labeled insured, with an LTV of 0-65%. RFA Bank's insured and insurable rows are both 4.74%; the table shows insured.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">6</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">7</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.53%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">8</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">9</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">10</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.74%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">11</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">12</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">13</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rbc/" class="text-teal-600 hover:underline">Royal Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">14</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/bmo/" class="text-teal-600 hover:underline">Bank of Montreal</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">15</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cibc/" class="text-teal-600 hover:underline">Canadian Imperial Bank of Commerce</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">16</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/manulife/" class="text-teal-600 hover:underline">Manulife Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">17</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.04%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">18</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/desjardins/" class="text-teal-600 hover:underline">Desjardins</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.09%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">19</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nationalbank/" class="text-teal-600 hover:underline">National Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">20</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.15%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">21</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">22</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/simplii/" class="text-teal-600 hover:underline">Simplii Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">23</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/equitable/" class="text-teal-600 hover:underline">Equitable Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.34% (best 5-year fixed): <strong>$2,723/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,346/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $623</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $37,380</li>
  </ul>
  <p class="text-sm mt-3">The best quote and the CIBC posted rate are the same figures as the week-45 post, so this estimate matches that post. Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a> or the <a href="/guides/mortgage-stress-test/" class="text-teal-700 hover:underline font-medium">mortgage stress test guide</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest labeled <strong>insured</strong> 5-year fixed is ATB Financial at 4.34%. Next is True North Mortgage at 4.39% insured, then Butler Mortgage and nesto at 4.44% insured. Butler Mortgage rates in this scrape are labeled insured. nesto's 4.44% row is labeled insured, with an LTV of 0-65%. The lowest labeled <strong>uninsured</strong> 5-year fixed quotes are ATB Financial and True North Mortgage, tied at 4.59%. ATB's uninsured quote was 4.59% in the week-45 post. True North's uninsured quote was 4.69% in that post. Meridian Credit Union is 4.76% uninsured, compared with 4.74% in that post. Desjardins is 5.09% uninsured, up from 4.99% in that post. RFA Bank's uninsured 5-year fixed is 5.29%. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Less than 20% down for insured pricing, or 20%+ for uninsured</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market — not a forecast. The October 28, 2026 Bank of Canada decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 28 recap</a>. Variable rates remain lower in this scrape (best 5-year variable 3.60% insured at Butler Mortgage; nesto 3.66% insured; Wealthsimple 3.70% insured), but they will move if prime moves after a future overnight-rate change. The <a href="/guides/fixed-vs-variable-mortgage-2026/" class="text-teal-600 hover:underline font-medium">fixed versus variable guide</a> walks through that choice. The <a href="/guides/bank-of-canada-rate-and-your-mortgage/" class="text-teal-600 hover:underline font-medium">Bank of Canada and your mortgage</a> guide separates the overnight rate, prime, and a fixed quote.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers. If a renewal is coming up, the <a href="/guides/2026-mortgage-renewal-playbook/" class="text-teal-600 hover:underline font-medium">2026 mortgage renewal playbook</a> walks through the timeline, and <a href="/guides/negotiate-mortgage-rate/" class="text-teal-600 hover:underline font-medium">how much below posted you can negotiate</a> is the conversation with the lender. Rates self-reported by Canadian borrowers online are aggregated on the <a href="/real-mortgage-rates/" class="text-teal-600 hover:underline font-medium">real mortgage rates</a> page. The <a href="/blog/below-the-line-mortgage-rate-report-november-2026/" class="text-teal-600 hover:underline font-medium">November 2026 below-the-line report</a> covers those reported rates for October 2026. To place one renewal offer on that distribution, use the <a href="/tools/renewal-offer-checker/" class="text-teal-600 hover:underline font-medium">renewal offer checker</a>.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-11-16",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 5,
    featured: true,
    image: "/blog/best-rates-week-39-2026.jpg"
  },
  {
    slug: novemberReport.slug,
    title: novemberReport.title,
    excerpt: novemberReport.excerpt,
    content: novemberReport.content,
    author: novemberReport.author,
    authorTitle: novemberReport.authorTitle,
    date: novemberReport.date,
    updatedDate: novemberReport.updatedDate,
    category: novemberReport.category,
    tags: novemberReport.tags,
    readTime: novemberReport.readTime,
    featured: novemberReport.featured,
    image: novemberReport.image,
  },
  {
    slug: "bank-of-canada-raises-rate-october-2026",
    title: "Bank of Canada Raises Rate to 2.50%: What It Means for Mortgage Renewals",
    excerpt: "The Bank of Canada raised its target for the overnight rate by 25 basis points to 2.50% on October 28, 2026. Here is what that decision means for variable, adjustable, and fixed mortgages, and for renewals.",
    content: `<p class="mb-4">The Bank of Canada announced on October 28, 2026 that it is raising its target for the overnight rate by 25 basis points to 2.50%. The Bank Rate is 2.75% and the deposit rate is 2.45%. The previous target was 2.25%, which the Bank had held on September 2, 2026. The next scheduled announcement is December 9, 2026. The next Monetary Policy Report will be released on January 27, 2027.</p>

<p class="mb-4 text-sm text-slate-600">Source: <a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" class="text-teal-600 hover:underline font-medium">Bank of Canada press release, October 28, 2026</a>. This article explains that release. It is not a mortgage offer and not a recommendation to choose a fixed or variable rate.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Why the Bank Raised Rates</h2>

<p class="mb-4">Governing Council said inflation is higher and more persistent than in the July Monetary Policy Report. It raised the policy rate to reduce the risk that continuing high energy prices spread broadly to the prices of other goods and services. The Bank said there could be a need to increase the policy rate further, but that given uncertainties it will proceed carefully. It also said it remains committed to maintaining Canadians' confidence in price stability.</p>

<p class="mb-3 font-semibold text-slate-800">Key points from the official release:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>CPI inflation has been around 3% since April and is expected to rise to about 3.5% by the end of the year</li>
  <li>Excluding gasoline, inflation was 2.2% in September, and measures of core inflation remain close to 2%</li>
  <li>CPI inflation is expected to average 3% in 2027, a percentage point above the July projection, then come down to 2% in the middle of 2028</li>
  <li>The conflict in the Middle East is in its eighth month. The Bank pointed to higher-for-longer energy prices and increased cost pass-through</li>
  <li>Businesses have mostly absorbed higher input costs so far. Bank surveys suggest cost pass-through will increase over the next year</li>
  <li>Near-term household and business inflation expectations have risen. Longer-term inflation expectations remain well anchored</li>
  <li>GDP growth was 3.3% in the second quarter, and recent indicators point to growth of about 2% in the third quarter, stronger than the July Report</li>
  <li>The Canadian economy is expected to grow 1% in 2026 and 2% in 2027 and 2028. Growth is expected to slow in the fourth quarter of 2026 because of new US tariffs, then pick up in 2027</li>
  <li>Consumption growth is expected to moderate, and housing is expected to remain relatively weak</li>
  <li>The unemployment rate has been around 6.5% for several months. The Bank said a broad set of indicators still points to some excess supply</li>
  <li>Advanced-economy sovereign bond yields are higher than in July. Global financial conditions have tightened since the July Report</li>
</ul>

<p class="mb-4">On September 2 the Bank left the target at 2.25%. The <a href="https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/" class="text-teal-600 hover:underline font-medium">policy-rate page</a> shows that same 2.25% target at every fixed announcement from January 28, 2026 through the September hold, after the October 29, 2025 cut to 2.25%. The <a href="/blog/bank-of-canada-holds-rate-september-2026/" class="text-teal-600 hover:underline font-medium">September 2026 hold recap</a> is that earlier decision. The October 28 announcement is the first change in the target since October 29, 2025.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Impact on Mortgage Rates</h2>

<p class="mb-4"><strong>Variable-rate and adjustable-rate mortgages</strong> are priced off a lender's prime rate. Lenders' prime rates typically move with the overnight rate, often by the same amount, but the lender sets prime and the effective date. This article does not state a new prime rate or a date when a payment will change. Lenders are expected to adjust prime after an overnight-rate increase. Check the announcement from your own lender, and the rule in your contract, before you assume a payment has changed. On many variable-rate mortgages the regular payment stays the same and more of it goes to interest. On an adjustable-rate mortgage the payment itself is usually recalculated. Compare live <a href="/rates/variable/" class="text-teal-600 hover:underline font-medium">variable rates</a>, and read how prime is tracked on the <a href="/prime-rate/" class="text-teal-600 hover:underline font-medium">prime rate in Canada</a> page.</p>

<p class="mb-4"><strong>Fixed-rate mortgages</strong> follow bond yields, not the overnight rate directly. The release says advanced-economy sovereign bond yields are higher than in July. A higher policy rate does not, by itself, set the five-year fixed quote a lender will offer. Shop the live <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed hub</a> rather than treating 2.50% as a mortgage rate.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">What Should Renewers Do?</h2>

<p class="mb-4">Homeowners renewing in the coming months are pricing a new term, not reliving the September hold. A variable or adjustable renewal will reflect prime once the lender has adjusted it. A fixed renewal is priced off the lender's funding costs, which track the bond market and can move between Bank of Canada dates. Start with the <a href="/tools/mortgage-renewal-calculator/" class="text-teal-600 hover:underline font-medium">renewal calculator</a> and the <a href="/tools/stress-test-qualifier/" class="text-teal-600 hover:underline font-medium">stress test qualifier</a> if the new loan has to be qualified again:</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center">1</span>
      <strong class="font-semibold text-slate-800">Name the product</strong>
    </div>
    <p class="text-sm text-slate-600">A fixed-payment variable mortgage and an adjustable-rate mortgage do not respond to prime the same way</p>
  </div>
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-teal-500 text-white text-xs font-bold flex items-center justify-center">2</span>
      <strong class="font-semibold text-slate-800">Ask the lender about prime</strong>
    </div>
    <p class="text-sm text-slate-600">The overnight rate is 2.50%. Your prime, and the day it changes, come from the lender</p>
  </div>
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-cyan-500 text-white text-xs font-bold flex items-center justify-center">3</span>
      <strong class="font-semibold text-slate-800">Price fixed quotes separately</strong>
    </div>
    <p class="text-sm text-slate-600">Fixed rates follow bond yields. The Bank said those yields are higher</p>
  </div>
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-slate-400 text-white text-xs font-bold flex items-center justify-center">4</span>
      <strong class="font-semibold text-slate-800">Re-check qualification</strong>
    </div>
    <p class="text-sm text-slate-600">A straight uninsured switch at renewal does not bring OSFI's stress test back; a refinance or extra funds still does</p>
  </div>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Looking Ahead</h2>

<p class="mb-4">The Bank said there could be a need to raise the policy rate further, and that given the uncertainties it will proceed carefully. It named the Middle East conflict, businesses' responses to cost pressures, and Canada-US trade as sources of uncertainty around the forecast. The next decision date is December 9, 2026. The next Monetary Policy Report is January 27, 2027.</p>

<p class="mb-4">Until a lender publishes a prime change, treat a variable or adjustable payment as unchanged. Treat a fixed quote as a live price that can move with bonds. For product choice, qualification, and closing costs, see the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a>.</p>`,
    author: "Andrew",
    authorTitle: "Mortgage Market Analyst",
    date: "2026-10-28",
    category: "news",
    tags: ["Bank of Canada", "interest rates", "renewals", "mortgage rates"],
    readTime: 6,
    featured: true,
    image: "/blog/boc-rate-hike-october-2026.jpg"
  },
  {
    slug: octoberReport.slug,
    title: octoberReport.title,
    excerpt: octoberReport.excerpt,
    content: octoberReport.content,
    author: octoberReport.author,
    authorTitle: octoberReport.authorTitle,
    date: octoberReport.date,
    updatedDate: octoberReport.updatedDate,
    category: octoberReport.category,
    tags: octoberReport.tags,
    readTime: octoberReport.readTime,
    featured: octoberReport.featured,
    image: octoberReport.image,
  },
  {
    slug: "best-5-year-fixed-rates-week-45-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week: Nov 2–8, 2026",
    excerpt: "The lowest 5-year fixed quotes among 25 Canadian lenders this week start at 4.34% (ATB Financial), from our November 2, 2026 scrape.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for November 2 - November 8, 2026 (ISO week 45). Figures below come from our November 2, 2026 scrape (<code>rates.json</code> on the site; last updated 2026-11-02 10:58 UTC; 239 rates, 25 lenders). The rate rows match <code>data/rates.json</code> in the site repository. For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<p class="mb-4">All 25 lenders from the <a href="/blog/best-5-year-fixed-rates-week-44-2026/" class="text-teal-600 hover:underline font-medium">week-44 post</a> stay in this week's rankings. National Bank of Canada's 5-year fixed row is unchanged at 5.14% uninsured. Its 5-year variable row in this scrape is 4.35% uninsured; the week-44 post cited 5.04% variable uninsured, and the <a href="/rate-changes/" class="text-teal-600 hover:underline font-medium">rate-change tracker</a> records that quote moving from 5.04% to 4.35% on October 31. RFA Bank's 5-year fixed rows are unchanged: 4.89% insured and 5.29% uninsured. The ranking uses the insured 4.89% quote.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Alberta financial</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="mb-4">Third place is a four-way tie, so the table lists every lender at 4.49% insured rather than stopping at five names. Alphabetical order is CMLS Financial, Home Trust, True North Mortgage, then Wealthsimple. Week over week versus the 25 lenders ranked in the <a href="/blog/best-5-year-fixed-rates-week-44-2026/" class="text-teal-600 hover:underline font-medium">week-44 post</a> (October 26 scrape), three raised their best 5-year fixed quote, two cut, and the other 20 were unchanged. The average of those best-per-lender quotes is 4.86%, the same two-decimal figure as the week-44 post.</p>

<p class="mb-4">ATB Financial is unchanged at 4.34% insured and still has the lowest quote. Butler Mortgage is unchanged at 4.44% insured. CMLS Financial and Wealthsimple are unchanged at 4.49% insured. Home Trust fell 0.50 percentage points, from 4.99% to 4.49% insured. True North Mortgage fell 0.10 points, from 4.59% to 4.49% insured. Coast Capital Savings rose from 4.51% to 4.62% insured, so it leaves the group that led the week-44 table. Desjardins rose 0.10 points, from 4.89% to 4.99% uninsured. Scotiabank rose 0.25 points, from 4.90% to 5.15% uninsured. Manulife Bank is unchanged at 4.89% insured. Manulife's posted 5-year fixed in this scrape is 5.59%, TD's posted 5-year fixed is 6.14%, and CIBC's is 6.49%, the same posted figures cited in the week-44 post.</p>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (25 lenders, best quote each):</span> 4.34% – 5.59%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of those best-per-lender quotes:</span> 4.86% (4.86% in the week-44 post)</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.14%, CIBC 6.49%, Manulife 5.59%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same November 2 scrape is <strong>3.45%</strong> insured at <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a>, unchanged from the week-44 post. Next are <a href="/lenders/butlermortgage/" class="text-teal-700 hover:underline font-medium">Butler Mortgage</a> at <strong>3.50%</strong> insured (3.25% in that post), <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a> at <strong>3.66%</strong> insured (3.41%), and <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a> at <strong>3.69%</strong> insured (3.44%). Those three increases are 0.25 percentage points. The lowest uninsured 5-year variable in this scrape is <strong>3.89%</strong> at Meridian, up from 3.64% in the week-44 post. The <a href="/rate-changes/" class="text-teal-700 hover:underline font-medium">rate-change tracker</a> records those four variable moves on October 29 and October 30. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a>.</p>
  <p class="text-sm text-slate-600">The Bank of Canada held the overnight rate at 2.25% on September 2, 2026. The October 28, 2026 announcement, still ahead when the week-44 post was written, raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-700 hover:underline font-medium">October 2026 recap</a> and the <a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/" class="text-teal-700 hover:underline font-medium">October 28 press release</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Lowest fixed quote by term</h2>

<p class="mb-4">Lowest fixed quote in the same November 2 scrape for each common term. The 5-year row is the same ATB Financial quote as above. The 1-year, 2-year, 3-year, 4-year, 5-year, 7-year, and 10-year lows match the week-44 term table.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Term</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.35%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.25%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">7-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.97%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">10-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">All 25 lenders this week</h2>

<p class="mb-4">Best 5-year fixed quote per lender from the same November 2 scrape. Type is the product in that row (insured or uninsured). Equal rates keep alphabetical order: CMLS Financial, Home Trust, True North Mortgage, and Wealthsimple share 4.49%; Meridian Credit Union and nesto share 4.59%; Manulife Bank and RFA Bank share 4.89%; Bank of Montreal, Canadian Imperial Bank of Commerce, Desjardins, and First National share 4.99%. TD Bank's insured and uninsured rows are both 5.39%; the table shows insured. Butler Mortgage rates in this scrape are labeled insured.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">6</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">7</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">8</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">9</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.62%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">10</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">11</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">12</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rbc/" class="text-teal-600 hover:underline">Royal Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">13</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/manulife/" class="text-teal-600 hover:underline">Manulife Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.89%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">14</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.89%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">15</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/bmo/" class="text-teal-600 hover:underline">Bank of Montreal</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">16</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cibc/" class="text-teal-600 hover:underline">Canadian Imperial Bank of Commerce</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">17</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/desjardins/" class="text-teal-600 hover:underline">Desjardins</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">18</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">19</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.04%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">20</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nationalbank/" class="text-teal-600 hover:underline">National Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">21</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.15%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">22</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/laurentian/" class="text-teal-600 hover:underline">Laurentian Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">23</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/simplii/" class="text-teal-600 hover:underline">Simplii Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">24</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">25</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/equitable/" class="text-teal-600 hover:underline">Equitable Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.34% (best 5-year fixed): <strong>$2,723/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,346/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $623</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $37,380</li>
  </ul>
  <p class="text-sm mt-3">Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a> or the <a href="/guides/mortgage-stress-test/" class="text-teal-700 hover:underline font-medium">mortgage stress test guide</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest labeled <strong>insured</strong> 5-year fixed is ATB Financial at 4.34%. Next are Butler Mortgage at 4.44% insured, then CMLS Financial, Home Trust, True North Mortgage, and Wealthsimple at 4.49% insured. Butler Mortgage rates in this scrape are labeled insured. The lowest labeled <strong>uninsured</strong> 5-year fixed quotes are ATB Financial at 4.59%, True North Mortgage at 4.69%, and Meridian Credit Union at 4.74%. True North's uninsured quote was 4.79% in the week-44 post. Desjardins is 4.99% uninsured, up from 4.89% in that post. RFA Bank's uninsured 5-year fixed is 5.29%. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Less than 20% down for insured pricing, or 20%+ for uninsured</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market — not a forecast. The October 28, 2026 Bank of Canada decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 28 recap</a>. Variable rates remain lower in this scrape (best 5-year variable 3.45% insured at Wealthsimple; Butler Mortgage 3.50% insured; nesto 3.66% insured), but they will move if prime moves after a future overnight-rate change. The <a href="/guides/fixed-vs-variable-mortgage-2026/" class="text-teal-600 hover:underline font-medium">fixed versus variable guide</a> walks through that choice. The <a href="/guides/bank-of-canada-rate-and-your-mortgage/" class="text-teal-600 hover:underline font-medium">Bank of Canada and your mortgage</a> guide separates the overnight rate, prime, and a fixed quote.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers. If a renewal is coming up, the <a href="/guides/2026-mortgage-renewal-playbook/" class="text-teal-600 hover:underline font-medium">2026 mortgage renewal playbook</a> walks through the timeline, and <a href="/guides/negotiate-mortgage-rate/" class="text-teal-600 hover:underline font-medium">how much below posted you can negotiate</a> is the conversation with the lender. Rates self-reported by Canadian borrowers online are aggregated on the <a href="/real-mortgage-rates/" class="text-teal-600 hover:underline font-medium">real mortgage rates</a> page. To place one renewal offer on that distribution, use the <a href="/tools/renewal-offer-checker/" class="text-teal-600 hover:underline font-medium">renewal offer checker</a>.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-11-02",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 5,
    featured: true,
    image: "/blog/best-rates-week-39-2026.jpg"
  },
  {
    slug: "best-5-year-fixed-rates-week-44-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week: October 26 - November 1",
    excerpt: "The lowest 5-year fixed quotes among 25 Canadian lenders this week start at 4.34% (ATB Financial), from our October 26, 2026 scrape.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for October 26 - November 1, 2026 (ISO week 44). Figures below come from our October 26, 2026 scrape (<code>rates.json</code> on the site; last updated 2026-10-26 09:59 UTC; 244 rates, 25 lenders). The rate rows match <code>data/rates.json</code> in the site repository. For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<p class="mb-4">All 25 lenders from the <a href="/blog/best-5-year-fixed-rates-week-43-2026/" class="text-teal-600 hover:underline font-medium">week-43 post</a> stay in this week's rankings. National Bank of Canada's 5-year fixed and 5-year variable rows remain distinct and unchanged: 5.14% fixed uninsured and 5.04% variable uninsured. RFA Bank's 5-year fixed rows are also unchanged: 4.89% insured and 5.29% uninsured. The ranking uses the insured 4.89% quote.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Alberta financial</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.51%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Credit union</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="mb-4">Third place is a tie, so the table lists both lenders at 4.49% insured. Week over week versus the 25 lenders ranked in the <a href="/blog/best-5-year-fixed-rates-week-43-2026/" class="text-teal-600 hover:underline font-medium">week-43 post</a> (October 19 scrape), two raised their best 5-year fixed quote and the other 23 were unchanged. None of those 25 cut a rate. The average of those best-per-lender quotes moved from 4.85% to 4.86%.</p>

<p class="mb-4">ATB Financial is unchanged at 4.34% insured and still has the lowest quote. Butler Mortgage is unchanged at 4.44% insured. CMLS Financial and Wealthsimple are unchanged at 4.49% insured, and Coast Capital Savings is unchanged at 4.51% insured, so the top five matches the week-43 post. Desjardins rose 0.20 percentage points, from 4.69% to 4.89% uninsured. Manulife Bank rose 0.10 points, from 4.79% to 4.89% insured. Manulife's posted 5-year fixed in this scrape is 5.59%, versus 5.39% in the week-43 post. TD's posted 5-year fixed is 6.14% and CIBC's is 6.49%, the same posted figures cited in that post.</p>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (25 lenders, best quote each):</span> 4.34% – 5.59%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of those best-per-lender quotes:</span> 4.86% (4.85% in the week-43 post)</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.14%, CIBC 6.49%, Manulife 5.59%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same October 26 scrape is <strong>3.25%</strong> insured at <a href="/lenders/butlermortgage/" class="text-teal-700 hover:underline font-medium">Butler Mortgage</a>, with <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a> at <strong>3.41%</strong> insured, <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a> at <strong>3.44%</strong> insured, and <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a> at <strong>3.45%</strong> insured. Those four insured quotes match the week-43 post. The lowest uninsured 5-year variable in this scrape is <strong>3.64%</strong> at Meridian, the same uninsured low cited in that post. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a>.</p>
  <p class="text-sm text-slate-600">The Bank of Canada held the overnight rate at 2.25% on September 2, 2026, so variable payments should not reprice from that decision alone. Fixed quotes still move with bond yields. When this roundup was published, the Bank of Canada was scheduled to announce on Wednesday, October 28, 2026. That decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-holds-rate-september-2026/" class="text-teal-700 hover:underline font-medium">September 2026 BoC hold recap</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Lowest fixed quote by term</h2>

<p class="mb-4">Lowest fixed quote in the same October 26 scrape for each common term. The 5-year row is the same ATB Financial quote as above. The 1-year, 3-year, 4-year, 5-year, 7-year, and 10-year lows match the week-43 term table. The 2-year low is Butler Mortgage at 4.34% insured; the week-43 post listed Butler Mortgage at 4.29%.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Term</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.35%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.25%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">7-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.97%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">10-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">All 25 lenders this week</h2>

<p class="mb-4">Best 5-year fixed quote per lender from the same October 26 scrape. Type is the product in that row (insured or uninsured). Equal rates keep alphabetical order: CMLS Financial is listed before Wealthsimple at the shared 4.49%, and Desjardins, Manulife Bank, and RFA Bank share 4.89%. TD Bank's insured and uninsured rows are both 5.39%; the table shows insured. Butler Mortgage rates in this scrape are labeled insured.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.51%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">6</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">7</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">8</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">9</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">10</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">11</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rbc/" class="text-teal-600 hover:underline">Royal Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">12</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/desjardins/" class="text-teal-600 hover:underline">Desjardins</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.89%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">13</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/manulife/" class="text-teal-600 hover:underline">Manulife Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.89%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">14</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.89%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">15</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.90%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">16</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/bmo/" class="text-teal-600 hover:underline">Bank of Montreal</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">17</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cibc/" class="text-teal-600 hover:underline">Canadian Imperial Bank of Commerce</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">18</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">19</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">20</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.04%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">21</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nationalbank/" class="text-teal-600 hover:underline">National Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">22</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/laurentian/" class="text-teal-600 hover:underline">Laurentian Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">23</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/simplii/" class="text-teal-600 hover:underline">Simplii Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">24</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">25</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/equitable/" class="text-teal-600 hover:underline">Equitable Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.34% (best 5-year fixed): <strong>$2,723/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,346/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $623</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $37,380</li>
  </ul>
  <p class="text-sm mt-3">Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a> or the <a href="/guides/mortgage-stress-test/" class="text-teal-700 hover:underline font-medium">mortgage stress test guide</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest labeled <strong>insured</strong> 5-year fixed is ATB Financial at 4.34%. Next are Butler Mortgage at 4.44% insured, CMLS Financial and Wealthsimple at 4.49% insured, and Coast Capital Savings at 4.51% insured. Butler Mortgage rates in this scrape are labeled insured. The lowest labeled <strong>uninsured</strong> 5-year fixed quotes are ATB Financial at 4.59%, Meridian Credit Union at 4.74%, and True North Mortgage at 4.79%. Desjardins is 4.89% uninsured, up from 4.69% in the week-43 post. RFA Bank's uninsured 5-year fixed is 5.29%. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Less than 20% down for insured pricing, or 20%+ for uninsured</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market — not a forecast. When this roundup was published, the Bank of Canada was scheduled to announce on Wednesday, October 28, 2026. That decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. Variable rates remain lower in this scrape (best 5-year variable 3.25% insured at Butler Mortgage; nesto 3.41% insured; Meridian 3.44% insured), but they will move if prime moves after a future overnight-rate change. The <a href="/guides/fixed-vs-variable-mortgage-2026/" class="text-teal-600 hover:underline font-medium">fixed versus variable guide</a> walks through that choice.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers. If a renewal is coming up, the <a href="/guides/2026-mortgage-renewal-playbook/" class="text-teal-600 hover:underline font-medium">2026 mortgage renewal playbook</a> walks through the timeline. Rates self-reported by Canadian borrowers online are aggregated on the <a href="/real-mortgage-rates/" class="text-teal-600 hover:underline font-medium">real mortgage rates</a> page. The <a href="/blog/below-the-line-mortgage-rate-report-november-2026/" class="text-teal-600 hover:underline font-medium">November 2026 below-the-line report</a> covers those reported rates for October 2026. To place one renewal offer on the current distribution, use the <a href="/tools/renewal-offer-checker/" class="text-teal-600 hover:underline font-medium">renewal offer checker</a>.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-10-26",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 5,
    featured: true,
    image: "/blog/best-rates-week-39-2026.jpg"
  },
  {
    slug: "best-5-year-fixed-rates-week-43-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week: October 19-25",
    excerpt: "The lowest 5-year fixed quotes among 25 Canadian lenders this week start at 4.34% (ATB Financial), from our October 19, 2026 scrape.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for October 19-25, 2026 (ISO week 43). Figures below come from our October 19, 2026 scrape (<code>rates.json</code> on the site; last updated 2026-10-19 09:57 UTC). For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<p class="mb-4">National Bank of Canada is included in this week's rankings, averages, and week-over-week comparisons. The <a href="/blog/best-5-year-fixed-rates-week-42-2026/" class="text-teal-600 hover:underline font-medium">week-42 post</a> left it out because its 5-year fixed and 5-year variable rows in the October 12 scrape were identical. In the October 19 scrape those rows are distinct: 5.14% fixed uninsured and 5.04% variable uninsured.</p>

<p class="mb-4">RFA Bank is also included. The week-42 post left out a 4.29% uninsured 5-year fixed that came from a fallback copy of its rate sheet. Today's rows come from a live scrape: 4.89% fixed insured and 5.29% fixed uninsured. The ranking uses the insured 4.89% quote.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Alberta financial</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.51%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Credit union</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="mb-4">Third place is a tie, so the table lists both lenders at 4.49% insured. Week over week versus the 23 lenders ranked in the week-42 post, three raised their best 5-year fixed quote and the other 20 were unchanged. None of those 23 cut a rate. The average of those best-per-lender quotes moved from 4.79% to 4.84%. Adding National Bank of Canada and RFA Bank, the average across all 25 best quotes is 4.85%.</p>

<p class="mb-4">ATB Financial is unchanged at 4.34% insured and still has the lowest quote. Butler Mortgage is unchanged at 4.44% insured. CMLS Financial and Wealthsimple are unchanged at 4.49% insured, and Coast Capital Savings is unchanged at 4.51% insured, so the top five matches the week-42 post. TD Bank rose 0.05 percentage points, from 5.34% to 5.39%. Tangerine rose 0.35 points, from 4.69% to 5.04% uninsured. Equitable Bank rose 0.70 points, from 4.89% to 5.59% uninsured. The Equitable row in this scrape is the Standard Mortgage Rate (Closed). TD's posted 5-year fixed in this scrape is 6.14%, versus 6.09% in the week-42 post. CIBC's posted 5-year fixed is 6.49% and Manulife's is 5.39%, the same posted figures cited in that post.</p>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (25 lenders, best quote each):</span> 4.34% – 5.59%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of those best-per-lender quotes:</span> 4.85% (4.84% for the 23 lenders ranked in week 42; that group was 4.79% then)</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.14%, CIBC 6.49%, Manulife 5.39%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same October 19 scrape is <strong>3.25%</strong> insured at <a href="/lenders/butlermortgage/" class="text-teal-700 hover:underline font-medium">Butler Mortgage</a>, with <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a> at <strong>3.41%</strong> insured, <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a> at <strong>3.44%</strong> insured, and <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a> at <strong>3.45%</strong> insured. Those four insured quotes match the week-42 post. The lowest uninsured 5-year variable in this scrape is <strong>3.64%</strong> at Meridian. The October 12 daily snapshot also lists Meridian at 3.64% as that uninsured low. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a>.</p>
  <p class="text-sm text-slate-600">The Bank of Canada held the overnight rate at 2.25% on September 2, 2026, so variable payments should not reprice from that decision alone. Fixed quotes still move with bond yields. When this roundup was published, the next decision was October 28, 2026. That decision raised the overnight target to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-holds-rate-september-2026/" class="text-teal-700 hover:underline font-medium">September 2026 BoC hold recap</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Lowest fixed quote by term</h2>

<p class="mb-4">Lowest fixed quote in the same October 19 scrape for each common term. The 5-year row is the same ATB Financial quote as above. The 1-year through 5-year lows match the week-42 term table. The 7-year low is Vancity at 4.97% uninsured; the week-42 post listed Tangerine at 4.79%. Tangerine's 7-year row in this scrape is 5.14%. The 10-year low is Tangerine at 5.19% uninsured; the week-42 post listed Tangerine at 4.99%.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Term</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.35%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.25%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">7-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.97%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">10-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">All 25 lenders this week</h2>

<p class="mb-4">Best 5-year fixed quote per lender from the same October 19 scrape. Type is the product in that row (insured or uninsured). Equal rates keep alphabetical order: CMLS Financial is listed before Wealthsimple at the shared 4.49%. TD Bank's insured and uninsured rows are both 5.39%; the table shows insured. Butler Mortgage rates in this scrape are labeled insured.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.51%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">6</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">7</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">8</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">9</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">10</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/desjardins/" class="text-teal-600 hover:underline">Desjardins</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">11</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/manulife/" class="text-teal-600 hover:underline">Manulife Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">12</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">13</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rbc/" class="text-teal-600 hover:underline">Royal Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">14</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.89%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">15</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.90%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">16</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/bmo/" class="text-teal-600 hover:underline">Bank of Montreal</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">17</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cibc/" class="text-teal-600 hover:underline">Canadian Imperial Bank of Commerce</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">18</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">19</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">20</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.04%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">21</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nationalbank/" class="text-teal-600 hover:underline">National Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">22</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/laurentian/" class="text-teal-600 hover:underline">Laurentian Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">23</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/simplii/" class="text-teal-600 hover:underline">Simplii Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">24</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">25</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/equitable/" class="text-teal-600 hover:underline">Equitable Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.34% (best 5-year fixed): <strong>$2,723/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,346/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $623</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $37,380</li>
  </ul>
  <p class="text-sm mt-3">Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest labeled <strong>insured</strong> 5-year fixed is ATB Financial at 4.34%. Next are Butler Mortgage at 4.44% insured, CMLS Financial and Wealthsimple at 4.49% insured, and Coast Capital Savings at 4.51% insured. Butler Mortgage rates in this scrape are labeled insured. The lowest labeled <strong>uninsured</strong> 5-year fixed quotes are ATB Financial at 4.59%, Desjardins at 4.69%, Meridian Credit Union at 4.74%, and True North Mortgage at 4.79%. RFA Bank's uninsured 5-year fixed is 5.29%. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Less than 20% down for insured pricing, or 20%+ for uninsured</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market — not a forecast. When this roundup was published, the next Bank of Canada decision was October 28, 2026. That decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. See the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 28 recap</a>. Variable rates remain lower in this scrape (best 5-year variable 3.25% insured at Butler Mortgage; nesto 3.41% insured), but they will move if prime moves after a future overnight-rate change.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers. Rates self-reported by Canadian borrowers online are aggregated on the <a href="/real-mortgage-rates/" class="text-teal-600 hover:underline font-medium">real mortgage rates</a> page. To place one renewal offer on that distribution, use the <a href="/tools/renewal-offer-checker/" class="text-teal-600 hover:underline font-medium">renewal offer checker</a>.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-10-19",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 5,
    featured: true,
    image: "/blog/best-rates-week-39-2026.jpg"
  },
  {
    slug: "best-5-year-fixed-rates-week-42-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week: October 12-18",
    excerpt: "The lowest 5-year fixed quotes among 23 Canadian lenders this week start at 4.34% (ATB Financial), from our October 12, 2026 scrape.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for October 12-18, 2026 (ISO week 42). Figures below come from our October 12, 2026 scrape (<code>rates.json</code> on the site; last updated 2026-10-12 10:00 UTC). For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<p class="mb-4">National Bank of Canada is left out of this week's rankings, averages, and week-over-week comparisons. Its 5-year fixed and 5-year variable rows in the October 12 scrape are identical, which looks like a scrape error.</p>

<p class="mb-4">RFA Bank is also left out of this week's rankings, averages, and week-over-week comparisons. Its 4.29% uninsured 5-year fixed in the October 12 scrape comes from a fallback copy of its rate sheet, and we could not confirm it with a live check. It still appears, marked unconfirmed, in the full lender table below.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Alberta financial</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for third</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.51%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Credit union</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="mb-4">Third place is a tie, so the table lists both lenders at 4.49% insured. Week over week versus our published week-41 best quote for each of these 23 lenders, no lender cut its 5-year fixed rate. Eight raised their best quote and the other 15 were unchanged. The average of those best-per-lender quotes moved from 4.74% to 4.79%. Week 41's published average was 4.73% across 25 lenders; 4.74% is that same table with National Bank and RFA Bank removed, so the comparison uses the same 23 names. That is a modest drift upward in fixed quotes. Fixed quotes still move with bond yields.</p>

<p class="mb-4">ATB Financial rose 0.20 percentage points, from 4.14% to 4.34% insured, and still has the lowest quote. CIBC rose 0.20 points to 4.99% insured, and Simplii Financial rose 0.20 points to 5.34% uninsured. Butler Mortgage rose 0.15 points, from 4.29% to 4.44% insured. Bank of Montreal rose 0.15 points, from 4.84% to 4.99% insured. True North Mortgage rose 0.10 points, from 4.49% to 4.59% insured, and left last week's top five. Royal Bank of Canada rose 0.10 points, from 4.74% to 4.84% insured. Wealthsimple rose 0.05 points, from 4.44% to 4.49% insured. CMLS Financial was unchanged at 4.49% insured, and Equitable Bank was unchanged at 4.89% uninsured.</p>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (23 lenders, best quote each):</span> 4.34% – 5.34%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of those best-per-lender quotes:</span> 4.79% (4.74% for these 23 lenders in week 41)</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.09%, CIBC 6.49%, Manulife 5.39%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same October 12 scrape is <strong>3.25%</strong> insured at <a href="/lenders/butlermortgage/" class="text-teal-700 hover:underline font-medium">Butler Mortgage</a>, with <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a> at <strong>3.41%</strong> insured, <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a> at <strong>3.44%</strong> insured, and <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a> at <strong>3.45%</strong> insured. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a>.</p>
  <p class="text-sm text-slate-600">The Bank of Canada held the overnight rate at 2.25% on September 2, 2026, so variable payments should not reprice from that decision alone. Fixed quotes still move with bond yields. When this roundup was published, the next decision was October 28, 2026. That decision raised the overnight target to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-holds-rate-september-2026/" class="text-teal-700 hover:underline font-medium">September 2026 BoC hold recap</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Lowest fixed quote by term</h2>

<p class="mb-4">Lowest fixed quote in the same October 12 scrape for each common term. The 5-year row is the same ATB Financial quote as above; RFA Bank's unconfirmed 4.29% is excluded. Type is the product on that row.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Term</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.35%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.25%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">7-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">10-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">All 24 lenders this week</h2>

<p class="mb-4">RFA Bank's 4.29% is shown for reference but is unconfirmed and not ranked.</p>

<p class="mb-4">Best 5-year fixed quote per lender from the same October 12 scrape, excluding National Bank. Type is the product in that row (insured or uninsured). Equal rates keep alphabetical order: CMLS Financial is listed before Wealthsimple at the shared 4.49%. TD Bank's insured and uninsured rows are both 5.34%; the table shows insured.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">—</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured (unconfirmed, not ranked)</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">1</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">2</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">3</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">4</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">5</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.51%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">6</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">7</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">8</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">9</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">10</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/desjardins/" class="text-teal-600 hover:underline">Desjardins</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">11</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">12</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/manulife/" class="text-teal-600 hover:underline">Manulife Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">13</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">14</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rbc/" class="text-teal-600 hover:underline">Royal Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">15</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/equitable/" class="text-teal-600 hover:underline">Equitable Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.89%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">16</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.90%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">17</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/bmo/" class="text-teal-600 hover:underline">Bank of Montreal</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">18</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cibc/" class="text-teal-600 hover:underline">Canadian Imperial Bank of Commerce</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">19</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">20</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">21</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/laurentian/" class="text-teal-600 hover:underline">Laurentian Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">22</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/simplii/" class="text-teal-600 hover:underline">Simplii Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">23</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.34% (best 5-year fixed): <strong>$2,723/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,346/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $623</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $37,380</li>
  </ul>
  <p class="text-sm mt-3">Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest labeled <strong>insured</strong> 5-year fixed is ATB Financial at 4.34%. Butler Mortgage is also insured, at 4.44%. The lowest confirmed labeled <strong>uninsured</strong> quotes in the same table are Desjardins and Tangerine at 4.69%. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Less than 20% down for insured pricing, or 20%+ for uninsured</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market — not a forecast. When this roundup was published, the next Bank of Canada decision was October 28, 2026. That decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. See the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 28 recap</a>. Variable rates remain lower in this scrape (best 5-year variable 3.25% insured at Butler Mortgage; nesto 3.41% insured), but they will move if prime moves after a future overnight-rate change.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-10-12",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 5,
    featured: true,
    image: "/blog/best-rates-week-39-2026.jpg"
  },
  {
    slug: "best-5-year-fixed-rates-week-41-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week: October 5-11",
    excerpt: "The lowest 5-year fixed quotes among 25 Canadian lenders this week start at 4.14% (ATB Financial), from our October 5, 2026 scrape.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for October 5-11, 2026 (ISO week 41). Figures below come from our October 5, 2026 scrape (<code>rates.json</code> on the site; last updated 2026-10-05 10:01 UTC). For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Alberta financial</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">4</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Digital lender</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for fifth</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Tied for fifth</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="mb-4">Fifth place is a tie, so the table lists both lenders at 4.49% insured. Week over week versus our published week-40 best quote for each of these 25 lenders, no lender cut its 5-year fixed rate. Twelve raised their best quote and the other 13 were unchanged. The average of those best-per-lender quotes moved from 4.65% to 4.73%. That is a broad, modest drift upward in fixed quotes. Fixed quotes still move with bond yields.</p>

<p class="mb-4">Coast Capital Savings rose 0.30 percentage points, from 4.21% to 4.51% insured, and left last week's top five. Alterna Bank rose 0.25 points to 4.69%. CIBC rose to 4.79%, Manulife Bank to 4.79%, Equitable Bank to 4.89%, Home Trust to 4.99%, Simplii Financial to 5.14%, and TD Bank to 5.34% — each up 0.20 points. Butler Mortgage rose 0.15 points, from 4.14% to 4.29% insured. Wealthsimple rose 0.10 points to 4.44%, and Meridian Credit Union rose 0.10 points to 4.59%. National Bank of Canada rose 0.05 points to 5.04%. ATB Financial was unchanged at 4.14% insured and remains the lowest quote. CMLS Financial and True North Mortgage were unchanged at 4.49% insured.</p>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (25 lenders, best quote each):</span> 4.14% – 5.34%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of those best-per-lender quotes:</span> 4.73% (4.65% in week 40)</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.09%, CIBC 6.49%, Manulife 5.39%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same October 5 scrape is <strong>3.25%</strong> insured at <a href="/lenders/butlermortgage/" class="text-teal-700 hover:underline font-medium">Butler Mortgage</a>, with <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a> at <strong>3.44%</strong> insured and <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a> / <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a> at <strong>3.45%</strong> insured. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a>.</p>
  <p class="text-sm text-slate-600">The Bank of Canada held the overnight rate at 2.25% on September 2, 2026, so variable payments should not reprice from that decision alone. Fixed quotes still move with bond yields. When this roundup was published, the next decision was October 28, 2026. That decision raised the overnight target to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-holds-rate-september-2026/" class="text-teal-700 hover:underline font-medium">September 2026 BoC hold recap</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Lowest fixed quote by term</h2>

<p class="mb-4">Lowest fixed quote in the same October 5 scrape for each common term. The 5-year row is the same ATB Financial quote as above. Type is the product on that row.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Term</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.35%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.25%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">7-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">10-year</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">All 25 lenders this week</h2>

<p class="mb-4">Best 5-year fixed quote per lender from the same October 5 scrape. Type is the product in that row (insured or uninsured). Equal rates keep the sort order used above: CMLS Financial is listed before True North Mortgage at the shared 4.49%.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">6</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">7</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.51%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">8</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">9</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">10</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">11</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/desjardins/" class="text-teal-600 hover:underline">Desjardins</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">12</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">13</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rbc/" class="text-teal-600 hover:underline">Royal Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.74%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">14</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cibc/" class="text-teal-600 hover:underline">Canadian Imperial Bank of Commerce</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">15</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/manulife/" class="text-teal-600 hover:underline">Manulife Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">16</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">17</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/bmo/" class="text-teal-600 hover:underline">Bank of Montreal</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">18</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/equitable/" class="text-teal-600 hover:underline">Equitable Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.89%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">19</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.90%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">20</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">21</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">22</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nationalbank/" class="text-teal-600 hover:underline">National Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.04%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">23</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/simplii/" class="text-teal-600 hover:underline">Simplii Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">24</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/laurentian/" class="text-teal-600 hover:underline">Laurentian Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">25</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.14% (best 5-year fixed): <strong>$2,668/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,346/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $678</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $40,680</li>
  </ul>
  <p class="text-sm mt-3">Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest labeled <strong>insured</strong> 5-year fixed is ATB Financial at 4.14%. Butler Mortgage is also insured, at 4.29%. The lowest labeled <strong>uninsured</strong> quote in the same table is RFA Bank at 4.29%. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Less than 20% down for insured pricing, or 20%+ for uninsured</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market — not a forecast. When this roundup was published, the next Bank of Canada decision was October 28, 2026. That decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. See the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 28 recap</a>. Variable rates remain lower in this scrape (best 5-year variable 3.25% insured at Butler Mortgage; Meridian 3.44% insured), but they will move if prime moves after a future overnight-rate change.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-10-05",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 5,
    featured: true,
    image: "/blog/best-rates-week-39-2026.jpg"
  },
  {
    slug: "best-5-year-fixed-rates-week-40-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week: September 28-October 4",
    excerpt: "The lowest 5-year fixed quotes among 25 Canadian lenders this week start at 4.14% (ATB Financial and Butler Mortgage), from our September 28, 2026 scrape.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for September 28-October 4, 2026 (ISO week 40). Figures below come from our September 28, 2026 scrape (<code>rates.json</code> on the site; last updated around 2026-09-28 09:55 UTC). For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Alberta financial</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">—</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.21%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">BC credit union</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">4</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Digital lender</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="mb-4">Week over week versus our published week-39 top five: ATB Financial improved from 4.29% to 4.14% and now ties Butler Mortgage for the lowest quote. Coast Capital Savings moved from 4.06% to 4.21%, Wealthsimple from 4.19% to 4.34%, and Butler from 4.09% to 4.14%. First National left the top tier (4.24% last week; 4.99% uninsured in this scrape). RFA Bank enters the top five at 4.29% uninsured.</p>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (25 lenders, best quote each):</span> 4.14% – 5.19%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of those best-per-lender quotes:</span> 4.65%</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.09%, CIBC 6.49%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same September 28 scrape is <strong>3.25%</strong> at <a href="/lenders/butlermortgage/" class="text-teal-700 hover:underline font-medium">Butler Mortgage</a>, with <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a> at <strong>3.44%</strong> insured and <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a> / <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a> at <strong>3.45%</strong> insured. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a>.</p>
  <p class="text-sm text-slate-600">The Bank of Canada held the overnight rate at 2.25% on September 2, 2026, so variable payments should not reprice from that decision alone. Fixed quotes still move with bond yields. When this roundup was published, the next decision was October 28, 2026. That decision raised the overnight target to 2.50%. The next scheduled announcement is December 9, 2026. Read the <a href="/blog/bank-of-canada-holds-rate-september-2026/" class="text-teal-700 hover:underline font-medium">September 2026 BoC hold recap</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">All 25 lenders this week</h2>

<p class="mb-4">Best 5-year fixed quote per lender from the same September 28 scrape. Type is the product in that row (insured or uninsured) when the scrape provided it. A dash means the scrape did not label the product type.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">—</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.21%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.34%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">6</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">7</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">8</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">9</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">10</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cibc/" class="text-teal-600 hover:underline">Canadian Imperial Bank of Commerce</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">11</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">12</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/manulife/" class="text-teal-600 hover:underline">Manulife Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">13</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">14</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/desjardins/" class="text-teal-600 hover:underline">Desjardins</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">15</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/equitable/" class="text-teal-600 hover:underline">Equitable Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">16</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rbc/" class="text-teal-600 hover:underline">Royal Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.74%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">17</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">18</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">19</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/bmo/" class="text-teal-600 hover:underline">Bank of Montreal</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">20</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.90%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">21</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/simplii/" class="text-teal-600 hover:underline">Simplii Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.94%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">22</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nationalbank/" class="text-teal-600 hover:underline">National Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">23</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">24</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">25</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/laurentian/" class="text-teal-600 hover:underline">Laurentian Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.14% (best 5-year fixed): <strong>$2,668/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,346/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $678</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $40,680</li>
  </ul>
  <p class="text-sm mt-3">Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest labeled <strong>insured</strong> 5-year fixed is ATB Financial at 4.14%. The lowest labeled <strong>uninsured</strong> quote in the same table is RFA Bank at 4.29%. Butler Mortgage also quotes 4.14% but the scrape did not mark insured vs uninsured for that row. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Less than 20% down for insured pricing, or 20%+ for uninsured</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market — not a forecast. When this roundup was published, the next Bank of Canada decision was October 28, 2026. That decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. See the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 28 recap</a>. Variable rates remain lower in this scrape (best labeled insured variable 3.44% at Meridian; Butler 3.25% unlabeled), but they will move if prime moves after a future overnight-rate change.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-09-28",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 5,
    featured: true,
    image: "/blog/best-rates-week-39-2026.jpg"
  },
  {
    slug: "best-5-year-fixed-rates-week-39-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week: September 21-27",
    excerpt: "The lowest 5-year fixed quotes among 25 Canadian lenders this week start at 4.06% (Coast Capital Savings), from our September 21, 2026 scrape.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for September 21-27, 2026 (ISO week 39). Figures below come from our September 21, 2026 scrape (<code>data/rates.json</code> / <a href="/api/rates.json" class="text-teal-600 hover:underline font-medium">/api/rates.json</a>, last updated 2026-09-21 10:10 UTC). For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.06%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">BC credit union</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.09%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Digital lender</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">4</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.24%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">National broker</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Credit union bank</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="mb-4">Week over week, the five lowest 5-year fixed quotes are unchanged versus week 38: Coast Capital Savings 4.06%, Butler Mortgage 4.09%, Wealthsimple 4.19%, First National 4.24%, and ATB Financial 4.29%.</p>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (25 lenders):</span> 4.06% – 5.14%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of 5-year fixed products in our table:</span> 4.56%</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.09%, CIBC 6.49%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same September 21 scrape is <strong>3.44%</strong> insured at <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a>, with <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a>, <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a>, and <a href="/lenders/firstnational/" class="text-teal-700 hover:underline font-medium">First National</a> at <strong>3.45%</strong> insured. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a>.</p>
  <p class="text-sm text-slate-600">The Bank of Canada held the overnight rate at 2.25% on September 2, 2026, so variable payments should not reprice from that decision alone. Fixed quotes still move with bond yields. Read the <a href="/blog/bank-of-canada-holds-rate-september-2026/" class="text-teal-700 hover:underline font-medium">September 2026 BoC hold recap</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">All 25 lenders this week</h2>

<p class="mb-4">Best 5-year fixed quote per lender from the same September 21 scrape. Type is the product in that row (insured or uninsured), not every product the lender offers.</p>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200">1</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.06%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">2</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.09%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">3</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">4</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/firstnational/" class="text-teal-600 hover:underline">First National</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.24%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">5</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/atb/" class="text-teal-600 hover:underline">ATB Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">6</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rfa/" class="text-teal-600 hover:underline">RFA Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.29%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">7</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nesto/" class="text-teal-600 hover:underline">nesto</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.39%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">8</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">9</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.44%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">10</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian Credit Union</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">11</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/hometrust/" class="text-teal-600 hover:underline">Home Trust</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.49%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">12</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/manulife/" class="text-teal-600 hover:underline">Manulife Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.54%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">13</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cmls/" class="text-teal-600 hover:underline">CMLS Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.54%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">14</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/equitable/" class="text-teal-600 hover:underline">Equitable Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.54%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">15</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/cibc/" class="text-teal-600 hover:underline">Canadian Imperial Bank of Commerce</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">16</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/simplii/" class="text-teal-600 hover:underline">Simplii Financial</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.59%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">17</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/tangerine/" class="text-teal-600 hover:underline">Tangerine</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">18</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/desjardins/" class="text-teal-600 hover:underline">Desjardins</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.69%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">19</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/rbc/" class="text-teal-600 hover:underline">Royal Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.74%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">20</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/vancity/" class="text-teal-600 hover:underline">Vancity</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">21</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/bmo/" class="text-teal-600 hover:underline">Bank of Montreal</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.84%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">22</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/nationalbank/" class="text-teal-600 hover:underline">National Bank of Canada</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.89%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">23</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/scotiabank/" class="text-teal-600 hover:underline">Scotiabank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">4.90%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200">24</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/laurentian/" class="text-teal-600 hover:underline">Laurentian Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.04%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200">25</td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/td/" class="text-teal-600 hover:underline">TD Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold">5.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.06% (best 5-year fixed): <strong>$2,656/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,373/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $717</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $43,020</li>
  </ul>
  <p class="text-sm mt-3">Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest 5-year fixed is an <strong>insured</strong> (high-ratio) product. The lowest <strong>uninsured</strong> 5-year fixed in the same table is Butler Mortgage at 4.09%. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Less than 20% down for insured pricing, or 20%+ for uninsured</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market — not a forecast. When this roundup was published, the next Bank of Canada decision was October 28, 2026. That decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. See the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 28 recap</a>. Variable rates remain lower in this scrape (best 3.44%), but they will move if prime moves after a future overnight-rate change.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-09-21",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 5,
    featured: true,
    image: "/blog/best-rates-week-39-2026.jpg"
  },
  {
    slug: "best-5-year-fixed-rates-week-38-2026",
    title: "Best 5-Year Fixed Mortgage Rates This Week: September 15-21",
    excerpt: "This week's top 5-year fixed rates from 25 Canadian lenders, scraped September 15, 2026. See who's offering the lowest rates and how much you could save versus posted bank rates.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for September 15-21, 2026 (ISO week 38). Figures below come from our September 15, 2026 scrape (<code>data/rates.json</code> / <a href="/api/rates.json" class="text-teal-600 hover:underline font-medium">/api/rates.json</a>, last updated 2026-09-15 10:39 UTC). For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/coastcapital/" class="text-teal-600 hover:underline">Coast Capital Savings</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.06%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">BC credit union</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">2</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/butlermortgage/" class="text-teal-600 hover:underline">Butler Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.09%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-cyan-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/alterna/" class="text-teal-600 hover:underline">Alterna Bank</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.14%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Credit union bank</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">4</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.19%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Digital lender</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/truenorth/" class="text-teal-600 hover:underline">True North Mortgage</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">4.24%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">National broker</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">5-year fixed range (25 lenders):</span> 4.06% – 4.99%</p>
  <p class="text-sm mb-2"><span class="font-semibold">Average of 5-year fixed products in our table:</span> 4.60%</p>
  <p class="text-sm"><span class="font-semibold">Posted rates in this scrape:</span> TD 6.09%, CIBC 6.49%</p>
</div>

<div class="bg-teal-50 rounded-lg p-6 mb-6 border border-teal-100">
  <h3 class="font-semibold text-teal-800 mb-3">Best 5-year variable this week</h3>
  <p class="text-sm mb-3">If you are comparing against a fixed quote, the lowest 5-year variable in the same September 15 scrape is <strong>3.44%</strong> insured at <a href="/lenders/meridian/" class="text-teal-700 hover:underline font-medium">Meridian</a>, with <a href="/lenders/nesto/" class="text-teal-700 hover:underline font-medium">nesto</a> and <a href="/lenders/wealthsimple/" class="text-teal-700 hover:underline font-medium">Wealthsimple</a> at <strong>3.45%</strong> insured. See the full <a href="/rates/variable/" class="text-teal-700 hover:underline font-medium">variable rate hub</a>.</p>
  <p class="text-sm text-slate-600">The Bank of Canada held the overnight rate at 2.25% on September 2, 2026, so variable payments should not reprice from that decision alone. Fixed quotes still move with bond yields. Read the <a href="/blog/bank-of-canada-holds-rate-september-2026/" class="text-teal-700 hover:underline font-medium">September 2026 BoC hold recap</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Example on a $500,000 mortgage</h2>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">25-year amortization, monthly payment estimate:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 4.06% (best 5-year fixed): <strong>$2,656/month</strong></li>
    <li>At 6.49% (CIBC posted in this scrape): <strong>$3,373/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly difference: $717</li>
    <li class="text-emerald-700 font-semibold">5-year difference: $43,020</li>
  </ul>
  <p class="text-sm mt-3">Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>. Qualification still uses the stress-test rate — check it with the <a href="/tools/stress-test-qualifier/" class="text-teal-700 hover:underline font-medium">stress test qualifier</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Insured vs uninsured</h2>

<p class="mb-4">This week's lowest 5-year fixed is an <strong>insured</strong> (high-ratio) product. The lowest <strong>uninsured</strong> 5-year fixed in the same table is Butler Mortgage at 4.09%. Shop both <a href="/rates/insured/" class="text-teal-600 hover:underline font-medium">insured</a> and <a href="/rates/uninsured/" class="text-teal-600 hover:underline font-medium">uninsured</a> hubs if your down payment sits near 20%.</p>

<p class="mb-3">The lowest advertised rates typically still require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit and documented income</li>
  <li>Debt-service ratios within lender guidelines</li>
  <li>Less than 20% down for insured pricing, or 20%+ for uninsured</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, these 5-year fixed quotes are the current market — not a forecast. When this roundup was published, the next Bank of Canada decision was October 28, 2026. That decision raised the overnight target by 25 basis points to 2.50%. The next scheduled announcement is December 9, 2026. See the <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 28 recap</a>. Variable rates remain lower in this scrape (best 3.44%), but they will move if prime moves after a future overnight-rate change.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>

<p class="mb-4">More context: the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a> covers product choice, qualification, and closing costs alongside these weekly numbers.</p>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2026-09-15",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 4,
    featured: true,
    image: "/blog/best-rates-week-38-2026.jpg"
  },
  {
    slug: "bank-of-canada-holds-rate-september-2026",
    title: "Bank of Canada Holds Rate at 2.25%: What It Means for Mortgage Renewals",
    excerpt: "The Bank of Canada kept its overnight rate unchanged at 2.25% on September 2, 2026. Here's what that hold means for variable vs fixed mortgages and homeowners facing renewals.",
    content: `<p class="mb-4">The Bank of Canada announced on September 2, 2026 that it is holding its target for the overnight rate at 2.25%, with the Bank Rate at 2.5% and the deposit rate at 2.20%. The next scheduled announcement, as of this decision, was October 28, 2026. This decision has direct implications for variable-rate payments and for anyone shopping a fixed term or renewal.</p>

<p class="mb-4">Update, November 9, 2026: On October 28, 2026 the Bank raised the target by 25 basis points to 2.50%, with the Bank Rate at 2.75% and the deposit rate at 2.45%. The next scheduled announcement is December 9, 2026. The <a href="/blog/bank-of-canada-raises-rate-october-2026/" class="text-teal-600 hover:underline font-medium">October 2026 recap</a> covers that decision.</p>

<p class="mb-4 text-sm text-slate-600">Source: <a href="https://www.bankofcanada.ca/2026/09/fad-press-release-2026-09-02/" class="text-teal-600 hover:underline font-medium">Bank of Canada press release, September 2, 2026</a>.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Why the Bank Held Rates</h2>

<p class="mb-4">Governing Council said the economy and inflation were evolving broadly as forecast in the July Monetary Policy Report, so it agreed to leave the policy rate unchanged. At the same time, it flagged higher upside risks to inflation and more uncertain growth because of new tariffs.</p>

<p class="mb-3 font-semibold text-slate-800">Key points from the official release:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Canadian GDP rose 3.3% in the second quarter after a very weak first quarter; the Bank described the pick-up as broad-based, with some of the strength reflecting temporary factors</li>
  <li>Consumption posted solid gains; housing activity rebounded after several weak quarters; exports and business investment were up sharply</li>
  <li>The unemployment rate edged down to 6.4% in July, but labour demand remains subdued and indicators still point to excess supply</li>
  <li>CPI inflation has been hovering around 3%, mainly because of persistently higher gasoline prices</li>
  <li>Excluding gasoline, inflation was 2.2% in July and measures of core inflation remained close to 2%</li>
  <li>The Middle East conflict is keeping energy prices high; new US tariffs and Canadian counter-measures followed a breakdown in trade talks</li>
  <li>Financial conditions have tightened since July, with long-term bond yields up globally, including in Canada</li>
</ul>

<p class="mb-4">Governing Council said it will assess the sustainability of the economic rebound and the outlook for inflation, and is prepared to adjust monetary policy as needed. The next Monetary Policy Report, as of this decision, was scheduled for October 28. It was published with that day's increase.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Impact on Mortgage Rates</h2>

<p class="mb-4"><strong>Variable-rate mortgages</strong> are priced off lender prime, which typically moves with the overnight rate. A hold means variable payments should not change solely because of this announcement. Compare live <a href="/rates/variable/" class="text-teal-600 hover:underline font-medium">variable rates</a> before you assume a discount to prime will last through October.</p>

<p class="mb-4">Prime, the policy-rate history, and the next decision dates are on the <a href="/prime-rate/" class="text-teal-600 hover:underline font-medium">prime rate in Canada</a> page.</p>

<p class="mb-4"><strong>Fixed-rate mortgages</strong> are priced off bond yields, not the overnight rate. The Bank explicitly noted that long-term yields have moved up since July. A policy-rate hold does not freeze 5-year fixed quotes. Shop the live <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed hub</a> rather than treating 2.25% as your mortgage rate.</p>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">Current Market Rates (September 15, 2026 scrape)</h3>
  <ul class="space-y-2 text-sm">
    <li><span class="font-medium">5-Year Fixed:</span> 4.06% – 4.99% (best: Coast Capital Savings 4.06% insured)</li>
    <li><span class="font-medium">5-Year Variable:</span> 3.44% – 4.24% (best: Meridian 3.44% insured)</li>
    <li><span class="font-medium">Overnight rate:</span> 2.25% (held September 2, 2026)</li>
  </ul>
  <p class="text-sm mt-3">Full weekly table: <a href="/blog/best-5-year-fixed-rates-week-38-2026/" class="text-teal-700 hover:underline font-medium">best 5-year fixed rates, week of September 15-21</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">What Should Renewers Do?</h2>

<p class="mb-4">If you were renewing before the October 28 decision, the shopping steps below were the ones that applied then. Start with the <a href="/tools/mortgage-renewal-calculator/" class="text-teal-600 hover:underline font-medium">renewal calculator</a> and confirm you still pass the <a href="/tools/stress-test-qualifier/" class="text-teal-600 hover:underline font-medium">stress test qualifier</a> at the contract rate plus the buffer:</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center">1</span>
      <strong class="font-semibold text-slate-800">Start shopping early</strong>
    </div>
    <p class="text-sm text-slate-600">Get quotes from 3-5 lenders while the overnight rate is unchanged</p>
  </div>
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-teal-500 text-white text-xs font-bold flex items-center justify-center">2</span>
      <strong class="font-semibold text-slate-800">Separate variable from fixed</strong>
    </div>
    <p class="text-sm text-slate-600">Variable follows prime; fixed still tracks bond yields</p>
  </div>
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-cyan-500 text-white text-xs font-bold flex items-center justify-center">3</span>
      <strong class="font-semibold text-slate-800">Don't accept the first offer</strong>
    </div>
    <p class="text-sm text-slate-600">Posted big-bank rates in this scrape run as high as 6.49%</p>
  </div>
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-slate-400 text-white text-xs font-bold flex items-center justify-center">4</span>
      <strong class="font-semibold text-slate-800">Re-check qualification</strong>
    </div>
    <p class="text-sm text-slate-600">A straight uninsured switch at renewal does not bring OSFI’s stress test back; a refinance or extra funds still does</p>
  </div>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Looking Ahead</h2>

<p class="mb-4">The Bank did not signal a cut or a hike. It said upside risks to inflation have increased — from still-high oil prices, elevated refinery margins, and new US and Canadian tariffs that could feed into consumer prices over time — while the recovery's sustainability is less certain. Governing Council is prepared to adjust the policy rate as needed.</p>

<p class="mb-4">As of September 2, the advice was to treat variable as stable versus that hold until October 28, and to treat fixed as a live quote. October 28 has since raised the target to 2.50%. For product choice, qualification, and closing costs, see the <a href="/mortgage-guide/" class="text-teal-600 hover:underline font-medium">mortgage guide</a>.</p>`,
    author: "Andrew",
    authorTitle: "Mortgage Market Analyst",
    date: "2026-09-02",
    category: "news",
    tags: ["Bank of Canada", "interest rates", "renewals", "mortgage rates"],
    readTime: 5,
    featured: true,
    image: "/blog/boc-rate-hold-september-2026.jpg"
  },
  {
    slug: "bank-of-canada-holds-rate-march-2025",
    title: "Bank of Canada Holds Rate at 2.75%: What It Means for Mortgage Renewals",
    excerpt: "The Bank of Canada kept its overnight rate unchanged at 2.75% in March 2025. Here's what this decision means for homeowners facing mortgage renewals this year.",
    content: `<p class="mb-4">The Bank of Canada announced today that it is holding its overnight rate steady at 2.75%, maintaining the status quo for the third consecutive meeting. This decision has significant implications for Canadian homeowners approaching mortgage renewals.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Why the Bank Held Rates</h2>

<p class="mb-4">The Bank of Canada cited moderate economic growth, cooling inflation, and a balanced labor market as reasons for keeping rates steady. Governor Tiff Macklem noted that while inflation has moved closer to the 2% target, the central bank wants to see sustained evidence before making further adjustments.</p>

<p class="mb-3 font-semibold text-slate-800">Key factors in the decision:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Headline inflation at 2.3%, within the target band</li>
  <li>Core inflation measures showing stabilization</li>
  <li>Consumer spending recovering gradually</li>
  <li>Housing market showing signs of balanced activity</li>
</ul>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Impact on Mortgage Rates</h2>

<p class="mb-4">For homeowners facing renewals in 2025, this hold provides some certainty. Variable-rate mortgage holders won't see immediate changes to their payments, while fixed-rate borrowers may benefit from stable bond yields that influence fixed mortgage pricing. Compare live <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rates</a> and <a href="/rates/variable/" class="text-teal-600 hover:underline font-medium">variable rates</a> before you lock in.</p>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">Current Market Rates (March 2025)</h3>
  <ul class="space-y-2 text-sm">
    <li><span class="font-medium">5-Year Fixed:</span> 3.64% - 4.89%</li>
    <li><span class="font-medium">5-Year Variable:</span> 3.40% - 4.75%</li>
    <li><span class="font-medium">Prime Rate:</span> 4.95%</li>
  </ul>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">What Should Renewers Do?</h2>

<p class="mb-4">If you're renewing in the next 6 months, start with our <a href="/tools/mortgage-renewal-calculator/" class="text-teal-600 hover:underline font-medium">renewal calculator</a> to see whether staying or switching saves more:</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center">1</span>
      <strong class="font-semibold text-slate-800">Start shopping early</strong>
    </div>
    <p class="text-sm text-slate-600">Get quotes from 3-5 lenders</p>
  </div>
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-teal-500 text-white text-xs font-bold flex items-center justify-center">2</span>
      <strong class="font-semibold text-slate-800">Consider your risk tolerance</strong>
    </div>
    <p class="text-sm text-slate-600">Fixed rates offer payment certainty</p>
  </div>
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-cyan-500 text-white text-xs font-bold flex items-center justify-center">3</span>
      <strong class="font-semibold text-slate-800">Negotiate</strong>
    </div>
    <p class="text-sm text-slate-600">Don't accept your lender's first offer</p>
  </div>
  <div class="bg-slate-50 rounded-lg p-4 border border-slate-200">
    <div class="flex items-center gap-2 mb-2">
      <span class="w-6 h-6 rounded-full bg-slate-400 text-white text-xs font-bold flex items-center justify-center">4</span>
      <strong class="font-semibold text-slate-800">Compare terms</strong>
    </div>
    <p class="text-sm text-slate-600">Look beyond just the rate</p>
  </div>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Looking Ahead</h2>

<p class="mb-4">Most economists now expect rate cuts to resume in late 2025, with the overnight rate potentially falling to 2.25% by year-end. This outlook suggests that variable rates could become more attractive for borrowers comfortable with some rate risk.</p>

<p class="mb-4">However, uncertainty remains. Trade tensions, government policy changes, and global economic conditions could all influence the Bank's future decisions.</p>`,
    author: "Andrew",
    authorTitle: "Mortgage Market Analyst",
    date: "2025-03-12",
    category: "news",
    tags: ["Bank of Canada", "interest rates", "renewals", "mortgage rates"],
    readTime: 5,
    featured: false,
    noIndex: true,
    image: "/blog/boc-rate-hold.jpg"
  },
  {
    slug: "best-5-year-fixed-rates-week-12-2025",
    title: "Best 5-Year Fixed Mortgage Rates This Week: March 10-16",
    excerpt: "This week's top 5-year fixed rates from 34 Canadian lenders. See who's offering the lowest rates and how much you could save compared to your current mortgage.",
    content: `<p class="mb-4">Every week, we analyze mortgage rates from Canada's top lenders to find you the best deals. Here's your weekly roundup of the best 5-year fixed mortgage rates for March 10-16, 2025. For the live table, see our <a href="/rates/5-year-fixed/" class="text-teal-600 hover:underline font-medium">5-year fixed rate hub</a> and split <a href="/rates/insured/" class="text-teal-600 hover:underline">insured</a> vs <a href="/rates/uninsured/" class="text-teal-600 hover:underline">uninsured</a> products.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">This Week's Top 5 Rates</h2>

<div class="overflow-x-auto mb-6">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="bg-slate-100">
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rank</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Lender</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Rate</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Type</th>
        <th class="p-3 text-left font-semibold border-b border-slate-200">Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium">nesto</td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">3.64%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Online digital lender</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-emerald-500 text-white text-xs font-bold rounded-full">1</span></td>
        <td class="p-3 border-t border-slate-200 font-medium">Butler Mortgage</td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">3.64%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Broker channel</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-teal-500 text-white text-xs font-bold rounded-full">3</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/meridian/" class="text-teal-600 hover:underline">Meridian</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">3.79%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Insured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Ontario credit union</td>
      </tr>
      <tr class="bg-slate-50">
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">4</span></td>
        <td class="p-3 border-t border-slate-200 font-medium">True North Mortgage</td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">3.89%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">National broker</td>
      </tr>
      <tr>
        <td class="p-3 border-t border-slate-200"><span class="inline-flex items-center justify-center w-6 h-6 bg-slate-400 text-white text-xs font-bold rounded-full">5</span></td>
        <td class="p-3 border-t border-slate-200 font-medium"><a href="/lenders/wealthsimple/" class="text-teal-600 hover:underline">Wealthsimple</a></td>
        <td class="p-3 border-t border-slate-200 font-semibold text-emerald-600">3.99%</td>
        <td class="p-3 border-t border-slate-200 text-slate-600">Uninsured</td>
        <td class="p-3 border-t border-slate-200 text-slate-500">Digital bank</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
  <p class="text-sm mb-2"><span class="font-semibold">Market Average:</span> 4.24%</p>
  <p class="text-sm"><span class="font-semibold">Posted Rate (Big Banks):</span> 4.89% - 6.44%</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Compared to Last Month</h2>

<p class="mb-4">The lowest available 5-year fixed rates have fallen approximately <strong class="font-semibold text-emerald-600">0.15%</strong> since February, continuing a gradual downward trend as bond yields have softened. This represents significant savings for new borrowers and those renewing this spring.</p>

<div class="bg-emerald-50 rounded-lg p-6 mb-6 border border-emerald-100">
  <h3 class="font-semibold text-emerald-800 mb-3">Example on a $500,000 mortgage:</h3>
  <ul class="space-y-2 text-sm">
    <li>At 3.64%: <strong>$2,520/month</strong></li>
    <li>At 4.89%: <strong>$2,877/month</strong></li>
    <li class="text-emerald-700 font-semibold">Monthly savings: $357</li>
    <li class="text-emerald-700 font-semibold">5-year savings: $21,420</li>
  </ul>
  <p class="text-sm mt-3">Estimate your own payment with the <a href="/tools/mortgage-calculator/" class="text-teal-700 hover:underline font-medium">mortgage payment calculator</a>.</p>
</div>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Who Qualifies for These Rates?</h2>

<p class="mb-3">The lowest rates typically require:</p>

<ul class="list-disc list-inside space-y-1 mb-6 ml-4">
  <li>Strong credit score (680+)</li>
  <li>Stable income and employment</li>
  <li>Debt-to-income ratios within guidelines</li>
  <li>Down payment of 20%+ for uninsured rates</li>
</ul>

<p class="mb-4">Some lenders also offer competitive insured rates (less than 20% down) that are only slightly higher.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Should You Lock In Now?</h2>

<p class="mb-4">For borrowers who value payment certainty, current fixed rates remain attractive. While rates may drift lower later in 2025, the risk of significant increases appears limited given economic forecasts.</p>

<p class="mb-4">Variable rates remain competitive at 3.40%-4.35%, but come with payment uncertainty if the Bank of Canada adjusts rates.</p>

<h2 class="text-xl font-semibold mt-8 mb-4 text-slate-900">Tips for Rate Shopping</h2>

<ol class="list-decimal list-inside space-y-2 mb-6 ml-4">
  <li>Get pre-approved to hold a rate for 90-120 days</li>
  <li>Compare rates AND terms (prepayment options, penalties)</li>
  <li>Consider using a mortgage broker for access to more lenders</li>
  <li>Don't forget to negotiate - even published rates often have room</li>
</ol>`,
    author: "Andrew",
    authorTitle: "Rate Analyst",
    date: "2025-03-10",
    category: "rates",
    tags: ["best rates", "fixed mortgage", "weekly update", "rate comparison"],
    readTime: 4,
    featured: false,
    image: "/blog/best-rates-march.jpg"
  },
  {
    slug: "bond-yields-mortgage-rates-explained",
    title: bondPost.title,
    excerpt: bondPost.excerpt,
    content: bondPost.content,
    author: bondPost.author,
    authorTitle: bondPost.authorTitle,
    date: bondPost.date,
    category: bondPost.category,
    tags: bondPost.tags,
    readTime: bondPost.readTime,
    featured: bondPost.featured,
    image: bondPost.image,
  },
];

export const getPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

export const getPostsByCategory = (category: BlogPost['category']): BlogPost[] => {
  return blogPosts.filter(post => post.category === category);
};

export const getFeaturedPosts = (): BlogPost[] => {
  return blogPosts.filter(post => post.featured);
};

export const getRecentPosts = (count: number = 5): BlogPost[] => {
  return [...blogPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
};

export const categories = {
  news: { label: 'News & Updates', description: 'Latest mortgage news and rate changes' },
  guides: { label: 'Guides', description: 'How-to guides and educational content' },
  rates: { label: 'Rate Updates', description: 'Weekly rate comparisons and market analysis' },
  market: { label: 'Market Analysis', description: 'Housing market trends and forecasts' },
};