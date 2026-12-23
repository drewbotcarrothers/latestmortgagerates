# Social posting

Latest Mortgage Rates posts rate updates and new blog articles to **X (Twitter)** and, when configured, the **Facebook Page**. Posting uses the X API v2 with OAuth 2.0 User Context (`scripts/x-client.ts`) plus `fetch` to Facebook Graph. Postiz is not used.

## Blog amplify

Blog amplify is on-demand. Dispatch `.github/workflows/post-to-social.yml` with `post_type=blog_amplify` to run `scripts/blog-to-social.ts`.

That script:

1. Loads `blogPosts` from `src/content/blog.ts`
2. Skips slugs already listed in `data/social-posted-blogs.json`
3. Picks the newest unposted post (default **N=1**, override with `MAX_POSTS`)
4. Posts once to X and once to the Facebook Page (title + excerpt + canonical URL `https://latestmortgagerates.ca/blog/{slug}/`)
5. Records the slug in `data/social-posted-blogs.json` and the workflow commits that file (`chore(social): mark blog {slug} as posted`) so we never double-post

If the blog `image` can be loaded (repo `public/` file, site path, or URL), it is uploaded with `POST https://api.x.com/2/media/upload` and attached as `media.media_ids`. If the image cannot be loaded, X still gets the text post.

Existing posts in that JSON file were seeded as already posted so turning this on does not blast historical articles. To amplify one of those, use a manual dispatch with **Force repost**.

If Facebook secrets are missing at runtime, X still posts and Facebook is skipped with a warning. The job does **not** fail. Missing X OAuth 2.0 secrets (when an X post is attempted) or an X API error **does** fail the job.

### Local / CI dry run

Prints payloads without posting and without writing the posted set:

```bash
DRY_RUN=true BLOG_SLUG=first-time-buyer-guide-2026 FORCE_REPOST=true npx tsx scripts/blog-to-social.ts
```

Omit `BLOG_SLUG` to preview the newest unposted post (usually none, because historical slugs are seeded).

X client payload self-check (no network, no secrets):

```bash
npx tsx scripts/x-client.ts
DRY_RUN=true CUSTOM_TEXT="Dry-run post" IMAGE=public/logo.png npx tsx scripts/custom-x-post.ts
```

## On-demand rate tweets

Unrelated to blog amplify. X posts run only when `.github/workflows/post-to-social.yml` is dispatched. Use that dispatch to run `scripts/smart-tweet.ts` or `scripts/monthly-poll.ts`. The monthly YouTube routine dispatches `post_type=custom_post` when the reported-rates video drops. See `.github/workflows/README.md`.

Optional `IMAGE` attaches a chart or table to those posts. Leave it empty to keep the existing text-only rate tweets.

## Required GitHub Actions secrets

**Settings → Secrets and variables → Actions** on `drewbotcarrothers/latestmortgagerates`.

### X / Twitter (OAuth 2.0 User Context)

| Secret | Purpose |
|--------|---------|
| `X_CLIENT_ID` | OAuth 2.0 Client ID |
| `X_CLIENT_SECRET` | OAuth 2.0 Client Secret |
| `X_ACCESS_TOKEN` | User-context access token (`tweet.write`, `media.write`, `offline.access`) |
| `X_REFRESH_TOKEN` | Refresh token issued with `offline.access` |

Access tokens expire after about two hours. The posting scripts refresh automatically with `POST https://api.x.com/2/oauth2/token` (`grant_type=refresh_token`, HTTP Basic `X_CLIENT_ID:X_CLIENT_SECRET`).

X **rotates** the refresh token on every refresh and invalidates the previous one. Persist the new pair or the next dispatch will fail.

### Persist rotated refresh tokens (strongly recommended)

| Secret | Purpose |
|--------|---------|
| `GH_SECRETS_PAT` | PAT that can write this repo's Actions secrets. Classic PAT: `repo` scope. Fine-grained PAT: **Secrets** read/write. `GH_PAT` is accepted as an alias. |

When `GH_SECRETS_PAT` is set, a refresh updates `X_ACCESS_TOKEN` and `X_REFRESH_TOKEN` with `gh secret set` (GitHub API fallback). When it is missing, the current post still goes out and the log prints a warning. Token values are never printed.

The default `GITHUB_TOKEN` cannot write Actions secrets.

### Facebook Page (Andrew must add these)

| Secret | Purpose |
|--------|---------|
| `FACEBOOK_PAGE_ID` | Numeric Facebook Page ID |
| `FACEBOOK_PAGE_ACCESS_TOKEN` | Long-lived **Page** access token |

Until those two exist, blog amplify still tweets and logs that Facebook was skipped.

The old OAuth 1.0a `TWITTER_*` secrets are unused. They were returning HTTP 402 (`credits depleted`).

## Manual dispatch for a slug

1. GitHub → **Actions** → **Post to Social Media** → **Run workflow**
2. Type of post: `blog_amplify`
3. Optional **blog slug** (e.g. `best-5-year-fixed-rates-week-38-2026`). Leave empty to amplify the newest unpublished post.
4. Check **Force repost** only if the slug is already in `data/social-posted-blogs.json` and you want to post it again.
5. Optional **image** overrides the blog featured image.

Equivalent locally (needs the same env vars as the workflow):

```bash
BLOG_SLUG=best-5-year-fixed-rates-week-38-2026 FORCE_REPOST=true npx tsx scripts/blog-to-social.ts
```

## Manual custom X post (text + optional image)

1. GitHub → **Actions** → **Post to Social Media** → **Run workflow**
2. Type of post: `custom_post`
3. **custom_text**: the post body
4. Optional **image**: `public/logo.png`, `/logo.png`, or an `https://` URL (PNG, JPEG, GIF, or WebP)
5. Optional **dry_run**: preview without publishing

Local:

```bash
CUSTOM_TEXT="Today's best 5-year fixed rates" IMAGE=public/logo.png npx tsx scripts/custom-x-post.ts
```

## How to get a Facebook Page token

High-level (Meta’s UI names shift; the permissions do not):

1. Create or open a Meta developer app at [developers.facebook.com](https://developers.facebook.com/)
2. Add the **Facebook Login** product if you need to generate a user token first
3. In Graph API Explorer (or your app’s token tool), generate a token for a user who is an admin of the Latest Mortgage Rates Page
4. Request Page permissions: `pages_manage_posts` and `pages_read_engagement` (and `pages_show_list` if you need to list Pages)
5. Exchange the short-lived **user** token for a long-lived user token, then request a **Page** access token for the Page (`GET /me/accounts` or the Page token field)
6. Confirm the token is a Page token (not a user token) and that it never expires, or set a reminder to refresh it
7. Put the Page id in `FACEBOOK_PAGE_ID` and the Page token in `FACEBOOK_PAGE_ACCESS_TOKEN`

Do not commit tokens. The script posts with `POST /{page-id}/feed` (`message` + `link`).
