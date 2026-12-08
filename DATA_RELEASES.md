# Monthly data release (draft plan)

The rate-history dataset at `/mortgage-rate-history/` is the site's citable asset. The page, its CSV (`/data/mortgage-rate-history.csv`) and its Dataset schema rebuild on every deploy, including the once-daily scrape deploy at 6 AM ET, so the "Updated" date tracks the latest snapshot.

The monthly release does not add a new data pipeline. It gives journalists, bloggers and AI answer engines a dated reason to cite the data once a month, on the same day as the Below-the-Line report.

## Sources (aggregates only)

- `data/historical_rates.json`, `data/weekly-rate-file-snapshots.json`, `data/rates.json`: the lowest 5-year rates for Insured (<20% down) and Uninsured (20%+ down), the Big Five median 5-year fixed posted rate, and big-bank prime.
- `data/community-weekly-medians.json` plus `src/data/community-rates.json`: weekly medians self-reported by Canadian borrowers online, with N. A median is published only when N ≥ 10.
- Never publish a single report. Never name where reports were posted. The posted-rate columns may name lenders, because they come from lender websites.

## Calendar

Release day is the day the monthly Below-the-Line report merges, normally the first business days of the month. The report is named for the month it publishes (the December 2026 edition covers November).

| When | Step |
|---|---|
| Last weekly community refresh of the month | Confirm `community-weekly-medians.json` gained the closed weeks: `node scripts/update-community-weekly-history.mjs` (the scrape workflow also runs it through `update-weekly-rate-snapshots.mjs`). |
| Release day, in the report PR | Use the rate-history numbers for the month in the report's "Data" box: the month-end lowest 5-year fixed for each label, the Big Five posted median, prime, and the reported medians with N. Link `/mortgage-rate-history/` and the CSV from the report. |
| Release day, in the report PR | Add the new report to `DATA_LINKS` in `src/lib/dataLinks.ts`, so `/rate-data/` and the history page point at the newest edition. |
| Release day, in the report PR | Put a three-number summary at the top of the report, using the same figures as the CSV row for the last complete week. This is the part people quote. |
| After merge (automatic) | Deploy, sitemap, IndexNow ping, and the social amplification workflow. Check `/mortgage-rate-history/` shows the new Updated date. |
| After merge | Newsletter issue leads with the three numbers and links the report and the CSV, once newsletter sending is unblocked (CASL mailing address). |
| After merge, optional | Upload the month-end CSV as a new version of the dataset on the listing sites below that are adopted, with the same title, description and citation each month. |

## Quality checks before release

- Every number in the report appears in the CSV or the rate file. Nothing is interpolated.
- Labels are exactly "Insured (<20% down)" and "Uninsured (20%+ down)".
- Reported medians show N, and N < 10 is shown as a dash.
- `npm test` and `npm run build` pass. `verify-static-api` checks the CSV header.

## No-outreach listings (self-serve; nothing has been signed up for)

All of these are submissions we make ourselves. None needs emailing anyone. Each needs Andrew's go-ahead before an account is created.

1. **Google Dataset Search.** Automatic from the Dataset schema on `/mortgage-rate-history/`. No account. Check it with Google's Rich Results Test after deploy.
2. **Zenodo.** Upload the month-end CSV as a versioned dataset to get a DOI, which academic and journalist citations prefer. Needs a free account (GitHub or ORCID sign-in).
3. **Kaggle Datasets.** "Canadian mortgage rate history (weekly)" with the CSV and a link back. Free account.
4. **Hugging Face Datasets.** Same CSV, with a dataset card that links the page. Free account.
5. **data.world.** Public dataset with the CSV and source link. Free account.
6. **AlternativeTo.** List the site and the renewal offer checker as alternatives to the big rate-comparison sites. Already pending (LMRB-7).
7. **Product Hunt.** One self-posted launch of the rate-history dataset or the renewal offer checker. Free account.
8. **Bing Webmaster Tools.** Verify the site and submit the sitemap. Bing is the site's largest search source in GA4. Needs a Microsoft sign-in by Andrew.

Deliberately excluded: anything that means asking another site to link (guest posts, list pull requests, resource-page requests), and community forums where borrower reports come from.
