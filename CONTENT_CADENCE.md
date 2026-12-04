# Content cadence

Blog posts live in `src/content/blog.ts` as `BlogPost` objects. Copy the HTML/Tailwind style, field names, and internal-link patterns from existing entries (`best-5-year-fixed-rates-week-38-2026` / `best-5-year-fixed-rates-week-12-2025`, `bank-of-canada-holds-rate-september-2026` / `bank-of-canada-holds-rate-march-2025`).

After a new post merges to `master`, GitHub Actions amplifies it once to X and Facebook. See `SOCIAL.md`.

Do not invent percentages. Pull live rates from `https://latestmortgagerates.ca/api/rates.json` and/or repo `data/rates.json`. Pull Bank of Canada rationale only from the official press release.

## Mondays — weekly 5-year fixed roundup

- `category: "rates"`
- Slug: `best-5-year-fixed-rates-week-{ISO}-YYYY` (ISO week, e.g. week 38 of 2026)
- List the top 5-year fixed quotes and note the best variable if the scrape includes one
- Link `/rates/5-year-fixed/`, `/rates/variable/`, `/rates/insured/`, `/rates/uninsured/`, and `/tools/mortgage-calculator/`
- Date the post to the Monday (or the scrape day if you publish later the same week)

## Bank of Canada announcement mornings — decision post

- Same morning as the overnight-rate announcement
- `category: "news"`
- Slug: `bank-of-canada-{holds|cuts|hikes}-rate-{month}-YYYY`
- Cover variable vs fixed and renewals
- Link `/rates/variable/`, `/rates/5-year-fixed/`, `/tools/stress-test-qualifier/`, and `/mortgage-guide/`
- Include the next scheduled decision date from the Bank’s information note

## Featured

Set `featured: true` on the newest / most important post(s). Unfeature stale weekly and prior-decision posts so the blog index highlights current rates and the latest BoC call.

## Tuesdays and Fridays — data-led post

- `category: "market"`, author `Andrew`. Literal `slug: "..."` in `src/content/blog.ts` (the sitemap reads literal slugs).
- Build the numbers in a function, like `src/lib/dataLedPosts.ts`, from `loadWeeklyHistory()` (the `/mortgage-rate-history/` rows), `data/rates.json`, and `src/data/community-rates.json`. Do not type rates into the HTML. Set `updatedDate` from the data's as-of date, so the post shows a visible Updated date and refreshes with each deploy.
- Pick the topic from Search Console: a query with impressions and an average position of about 5–40 that no indexed page answers with data. Do not write templated "X vs Y" pages or per-lender, per-city, or per-bank-pair posts.
- Borrower-reported figures are aggregates only. Quote a median only when N is at least 10, and never name where reports were posted.
- Use the labels "Insured (<20% down)" and "Uninsured (20%+ down)" (`&lt;` in HTML). No forecasts. Arithmetic scenarios must say they are not forecasts.
- Link `/mortgage-rate-history/`, `/trends/`, the relevant rate table, and one calculator or guide. Add a test that checks the quoted numbers against the data files.
