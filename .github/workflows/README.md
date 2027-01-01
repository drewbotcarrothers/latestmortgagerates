# GitHub Actions Workflows

This directory contains all GitHub Actions workflows for the LatestMortgageRates.ca project.

## Workflows Overview

| Workflow | File | Trigger | Purpose |
|----------|------|---------|---------|
| **CI/CD Pipeline** | `ci-cd.yml` | Push to master, PRs | Lint, build, and deploy on code changes |
| **Scrape & Deploy** | `scrape-and-deploy.yml` | Schedule (once daily at 6 AM ET), manual — **self-hosted `lmr-home` Mac only** (no `pull_request`) | Scrape rates, commit changes, auto-deploy |
| **Post to Social** | `post-to-social.yml` | Manual `workflow_dispatch` only | On-demand X posts and blog amplify to X/Facebook |
| **Send Email Alerts** | `send-email-alerts.yml` | Schedule (daily/weekly/monthly), manual | Send subscriber email alerts |

---

## Detailed Workflow Descriptions

### 1. CI/CD Pipeline (`ci-cd.yml`)

**Purpose**: Continuous integration and deployment for code changes

**Triggers**:
- Push to `master` or `main`
- Pull requests to `master` or `main`
- Manual dispatch

**Jobs**:
1. **Lint & Type Check**: Runs ESLint and TypeScript checks
2. **Build**: Builds the Astro static site and uploads artifacts
3. **Deploy**: Deploys to Hostinger via explicit FTPS (only on push to master), then notifies IndexNow

**IndexNow** (`scripts/indexnow.mjs`): After the FTP upload succeeds on `master`, the deploy job POSTs URLs to `https://api.indexnow.org/indexnow`. The JSON body is `host` (`latestmortgagerates.ca`), `key`, `keyLocation`, and `urlList`. The public key file is `public/f0956c5fe15867d30a585c942ef7d5be.txt` (the file name and the file body are the same 32-character hex key). Astro copies it to the site root, so the live key URL is `https://latestmortgagerates.ca/f0956c5fe15867d30a585c942ef7d5be.txt`.

By default the script submits every URL in the built sitemap (`dist/sitemap-index.xml` and the urlset it points at). Pass `--changed urls.txt` (one absolute URL per line) to submit that list instead. Each request holds at most 10,000 URLs; longer lists are split. The step uses `continue-on-error`, so a failed notification does not fail a deploy that already uploaded. `--dry-run` prints the count and does not call the API.

**Google Search Console Sitemap** (`scripts/gsc-sitemap.mjs`): After IndexNow, the deploy job optionally submits `https://latestmortgagerates.ca/sitemap-index.xml` to the Google Search Console API (`PUT /webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}`). It uses zero external packages (native Node 22 RS256 JWT + `fetch`) and skips cleanly when the `GSC_SERVICE_ACCOUNT_JSON` repository secret is unset. To enable:
1. Enable the **Google Search Console API** in Google Cloud Console and create a Service Account + JSON key.
2. Add the service account's `client_email` as a **Full** user in Google Search Console (**Settings → Users and permissions**).
3. Save the full JSON key (or base64-encoded JSON) as GitHub Actions secret `GSC_SERVICE_ACCOUNT_JSON`. Optionally set repository variable `GSC_SITE_URL` (`sc-domain:latestmortgagerates.ca` or `https://latestmortgagerates.ca/`); otherwise the script tries the domain property first and falls back to the URL-prefix property automatically.

**Concurrency**: Cancels in-progress runs for the same branch

---

### 2. Scrape & Deploy (`scrape-and-deploy.yml`)

**Purpose**: Automated rate scraping and deployment

**Runner**: Self-hosted home Mac — `[self-hosted, macOS, lmr-home]` (Canadian residential ISP IP for live BMO). See `RUNNER.md`. **Do not add `pull_request` triggers** (public repo + self-hosted).

**Triggers** (keep these only):
- Schedule: once daily at 6 AM ET (11:00 UTC) — Mac must be awake
- Manual `workflow_dispatch`

**Jobs**:
1. **Scrape**: Runs Python/Playwright scraper for 25+ lenders
2. **Commit**: Commits rate changes to repository
3. **Build**: Rebuilds the application with new data
4. **Deploy**: Deploys updated site to Hostinger via explicit FTPS

**Features**:
- Homebrew Python 3.11 + Node 22 (does **not** use `actions/setup-python` / `setup-node`; those need `/Users/runner/hostedtoolcache` on macOS — see `RUNNER.md`)
- Playwright Chromium + WebKit via `python -m playwright install chromium` / `webkit` (no Linux apt/`install-deps`). WebKit is the Safari-like fallback for BMO.
- Optional proxy secrets as fallback only; home IP is the primary BMO path
- Hostinger explicit FTPS deploy and git commit of `data/` are unchanged

---

### 3. Post to Social (`post-to-social.yml`)

**Purpose**: On-demand social media posts (rate tweets + blog amplify). X posts run only from `workflow_dispatch`. The monthly YouTube routine dispatches this workflow with `post_type=custom_post` when the reported-rates video drops.

**Triggers**:
- Manual dispatch with post type selection (`smart_tweet`, `monthly_poll`, `blog_amplify`, `custom_post`, …)

**Jobs**:
- **Post to X**: Manual rate updates via `scripts/smart-tweet.ts` and `scripts/monthly-poll.ts`, plus `custom_post` (`scripts/custom-x-post.ts`) for owner-written text and an optional image
- **Amplify blog post**: Posts the newest unpublished blog article to X and the Facebook Page, then commits `data/social-posted-blogs.json`

See **`SOCIAL.md`** for copy rules, Facebook Page secrets, dry-run, and how to dispatch a specific slug.

**Future Extensions**:
- Post to Bluesky
- Post to LinkedIn

---

### 4. Send Email Alerts (`send-email-alerts.yml`)

**Purpose**: Send email alerts to subscribers

**Triggers**:
- Schedule: Daily at 9:00 AM EST
- Schedule: Weekly on Sundays at 9:00 AM EST
- Schedule: Monthly on the 1st at 9:00 AM EST
- Manual dispatch with frequency selection

**Jobs**:
- **Send Alerts**: Determines frequency and sends appropriate alerts

**Features**:
- Multi-frequency support (daily/weekly/monthly)
- Automatic frequency detection from schedule
- Log artifact upload

---

## Environment Variables & Secrets

Required secrets (set in GitHub Settings > Secrets and variables > Actions):

### Deployment
- `SFTP_HOST` - Hostinger FTP server (same secret; deploys use explicit FTPS on port 21)
- `SFTP_USERNAME` - FTP username
- `SFTP_PASSWORD` - FTP password

### Social Media (X/Twitter) — OAuth 2.0 User Context
- `X_CLIENT_ID` - OAuth 2.0 Client ID
- `X_CLIENT_SECRET` - OAuth 2.0 Client Secret
- `X_ACCESS_TOKEN` - User-context access token
- `X_REFRESH_TOKEN` - Refresh token (`offline.access`); rotated on every refresh
- `GH_SECRETS_PAT` - Optional but recommended PAT that can write Actions secrets so rotated X tokens persist across runs

### Social Media (Facebook Page) — add these for blog amplify
- `FACEBOOK_PAGE_ID` - Numeric Facebook Page ID
- `FACEBOOK_PAGE_ACCESS_TOKEN` - Long-lived Page access token (`pages_manage_posts`, `pages_read_engagement`)

Full setup: **`SOCIAL.md`**. Missing Facebook secrets skip the Page post; X still goes out.

### Email (for alerts)
- `SMTP_HOST` - SMTP server
- `SMTP_PORT` - SMTP port
- `SMTP_USER` - SMTP username
- `SMTP_PASS` - SMTP password

---

## Development Notes

### Adding a New Workflow

1. Create a new `.yml` file in this directory
2. Follow the naming convention: `kebab-case-descriptive-name.yml`
3. Include proper triggers (schedule, push, manual)
4. Add concurrency control for workflows that shouldn't overlap
5. Document the workflow in this README

### Testing Workflows Locally

Use [act](https://github.com/nektos/act) to test workflows locally:

```bash
# Install act
brew install act

# Run a specific workflow
act -W .github/workflows/ci-cd.yml

# Run with secrets
act -s FTP_PASSWORD=secret -W .github/workflows/scrape-and-deploy.yml
```

### Workflow Status Badges

Add these badges to your main README.md:

```markdown
![CI/CD](https://github.com/drewbotcarrothers/latestmortgagerates/workflows/CI/CD%20Pipeline/badge.svg)
![Scrape](https://github.com/drewbotcarrothers/latestmortgagerates/workflows/Scrape%20Rates%20%26%20Deploy/badge.svg)
```

---

## Troubleshooting

### Common Issues

**FTPS Deployment Fails**
- Check secrets are set correctly in GitHub
- Verify credentials work with FileZilla using **Require explicit FTP over TLS** on port 21
- Check server path is correct
- Keep `protocol: ftps` and `security: loose` (the FTP certificate is `*.hstgr.io`)
- Plain `protocol: ftp` stops working on Hostinger on 6 January 2027

**FTPError: 550 api/version/index.html: Not a directory**
- Hostinger has a Next.js leftover **file** `api/version` and (after the failed Astro FTP) a **directory** `api/rates/`. Emit `api/version.json` + file `api/version`, and `api/rates.json` + `api/rates/index.html`. Never emit `api/version/index.html` or a file named `api/rates`. See `scripts/verify-static-api.mjs`.
- Do **not** enable `dangerous-clean-slate` on `server-dir: ./` — that wipes Hostinger extras (PHP, etc.).
- After merging the API-path fix, re-run **Scrape Rates & Deploy** on `master`. Attempt 1 should succeed; the 2-minute retry only runs if attempt 1 failed (`continue-on-error` makes a failed attempt 1 look like a check in the UI).

**Setup Python fails with `mkdir: /Users/runner: Permission denied`**
- `actions/setup-python` was used on the Mac. The scrape workflow must use the Homebrew setup script instead (`RUNNER.md`)

**Scraper Times Out**
- Confirm the `lmr-home` Mac runner is online and idle (`RUNNER.md`)
- BMO blocks GitHub-hosted datacenter IPs; this job must not run on `ubuntu-latest`
- Check Playwright Chromium install (`python -m playwright install chromium`)
- Review scraper logs

**Job queued / waiting for a runner**
- Mac asleep, lid closed, or runner app not running
- Labels missing `lmr-home` / `macOS` / `self-hosted`
- Use **Run workflow** after waking the Mac; missed crons are not retried

**Build Fails**
- Check Node.js version compatibility
- Ensure all dependencies are in package.json
- Run `npm ci` locally to verify

---

## Migration from Old Workflows

This setup replaces the following old workflows:
- `deploy.yml` → `ci-cd.yml`
- `daily-scrape.yml` + `scrape-rates.yml` → `scrape-and-deploy.yml`
- `daily-tweet.yml` + `tweet-rates.yml` → `post-to-social.yml`
- `send-alerts.yml` → `send-email-alerts.yml`

The new workflows provide:
- Better dependency management with `needs`
- Consistent structure and naming
- Improved caching
- Artifact passing between jobs
- Better concurrency control
