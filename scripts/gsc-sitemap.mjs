import { createSign } from "node:crypto";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const GOOGLE_TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token";
export const GSC_WEBMASTERS_SCOPE = "https://www.googleapis.com/auth/webmasters";
export const DEFAULT_GSC_SITES = [
  "sc-domain:latestmortgagerates.ca",
  "https://latestmortgagerates.ca/",
];
export const DEFAULT_SITEMAP_URL = "https://latestmortgagerates.ca/sitemap-index.xml";

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), "utf8");
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

/**
 * Parses a Google Cloud service account key from raw JSON or base64-encoded JSON.
 */
export function parseServiceAccount(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return null;

  let jsonText = trimmed;
  if (!trimmed.startsWith("{")) {
    try {
      jsonText = Buffer.from(trimmed, "base64").toString("utf8").trim();
    } catch {
      throw new Error("GSC_SERVICE_ACCOUNT_JSON is neither valid JSON nor base64-encoded JSON");
    }
  }

  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error("GSC_SERVICE_ACCOUNT_JSON could not be parsed as JSON");
  }

  if (!parsed || typeof parsed !== "object") {
    throw new Error("GSC_SERVICE_ACCOUNT_JSON must be a JSON object");
  }
  const clientEmail = String(parsed.client_email || "").trim();
  const privateKey = String(parsed.private_key || "").replace(/\\n/g, "\n").trim();
  const tokenUri = String(parsed.token_uri || GOOGLE_TOKEN_ENDPOINT).trim();

  if (!clientEmail || !privateKey) {
    throw new Error("GSC_SERVICE_ACCOUNT_JSON must include client_email and private_key");
  }
  return { clientEmail, privateKey, tokenUri };
}

/**
 * Creates a short-lived RS256 JWT assertion for Google OAuth2 service account exchange.
 */
export function createServiceAccountJwt({
  clientEmail,
  privateKey,
  scope = GSC_WEBMASTERS_SCOPE,
  tokenUri = GOOGLE_TOKEN_ENDPOINT,
  nowSeconds = Math.floor(Date.now() / 1000),
}) {
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope,
      aud: tokenUri,
      iat: nowSeconds,
      exp: nowSeconds + 3600,
    }),
  );
  const signingInput = `${header}.${payload}`;
  const signer = createSign("RSA-SHA256");
  signer.update(signingInput);
  signer.end();
  const signature = base64UrlEncode(signer.sign(privateKey));
  return `${signingInput}.${signature}`;
}

export function buildSitemapEndpoint(siteUrl, sitemapUrl) {
  return `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/sitemaps/${encodeURIComponent(sitemapUrl)}`;
}

async function fetchAccessToken(serviceAccount, fetchImpl) {
  const assertion = createServiceAccountJwt(serviceAccount);
  const body = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion,
  });

  const response = await fetchImpl(serviceAccount.tokenUri, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });

  if (!response.ok) {
    const text = typeof response.text === "function" ? await response.text() : "";
    throw new Error(`Google OAuth2 token exchange failed (HTTP ${response.status})${text ? `: ${text.slice(0, 300)}` : ""}`);
  }

  const data = await response.json();
  if (!data?.access_token) {
    throw new Error("Google OAuth2 response did not contain an access_token");
  }
  return data.access_token;
}

export async function submitGscSitemap({
  serviceAccountJson = process.env.GSC_SERVICE_ACCOUNT_JSON || "",
  siteUrl = process.env.GSC_SITE_URL || "",
  sitemapUrl = DEFAULT_SITEMAP_URL,
  dryRun = false,
  fetchImpl = fetch,
} = {}) {
  const candidateSites = siteUrl.trim() ? [siteUrl.trim()] : DEFAULT_GSC_SITES;

  if (!String(serviceAccountJson || "").trim()) {
    console.log(
      "GSC sitemap submit skipped: GSC_SERVICE_ACCOUNT_JSON secret is not configured.",
    );
    return { skipped: true, submitted: false };
  }

  const serviceAccount = parseServiceAccount(serviceAccountJson);

  if (dryRun) {
    console.log(
      `GSC dry run: would submit ${sitemapUrl} for ${candidateSites.join(" (fallback: ")}${candidateSites.length > 1 ? ")" : ""} using ${serviceAccount.clientEmail}`,
    );
    return { skipped: false, submitted: false, dryRun: true, candidateSites, sitemapUrl };
  }

  const accessToken = await fetchAccessToken(serviceAccount, fetchImpl);
  let lastError = null;

  for (let i = 0; i < candidateSites.length; i += 1) {
    const candidate = candidateSites[i];
    const endpoint = buildSitemapEndpoint(candidate, sitemapUrl);
    const response = await fetchImpl(endpoint, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Length": "0",
      },
    });

    if (response.ok) {
      console.log(`GSC accepted sitemap ${sitemapUrl} for property ${candidate}`);
      return { skipped: false, submitted: true, siteUrl: candidate, sitemapUrl };
    }

    const text = typeof response.text === "function" ? await response.text() : "";
    const canFallback =
      (response.status === 403 || response.status === 404) && i + 1 < candidateSites.length;
    if (canFallback) {
      console.log(
        `GSC HTTP ${response.status} for ${candidate}; trying fallback property ${candidateSites[i + 1]}`,
      );
      continue;
    }

    lastError = new Error(
      `GSC sitemap PUT failed for ${candidate} (HTTP ${response.status})${text ? `: ${text.slice(0, 300)}` : ""}`,
    );
    throw lastError;
  }

  throw lastError ?? new Error("GSC sitemap submission failed");
}

function parseArgs(argv) {
  const args = { site: "", sitemap: DEFAULT_SITEMAP_URL, dryRun: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--site") args.site = argv[++i] || "";
    else if (arg === "--sitemap") args.sitemap = argv[++i] || DEFAULT_SITEMAP_URL;
    else if (arg === "--dry-run") args.dryRun = true;
    else if (arg === "--help") args.help = true;
  }
  return args;
}

function invokedDirectly() {
  const entry = process.argv[1];
  if (!entry) return false;
  return resolve(entry) === fileURLToPath(import.meta.url);
}

if (invokedDirectly()) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(
      "Usage: node scripts/gsc-sitemap.mjs [--site sc-domain:latestmortgagerates.ca] [--sitemap https://latestmortgagerates.ca/sitemap-index.xml] [--dry-run]",
    );
    process.exit(0);
  }
  submitGscSitemap({
    siteUrl: args.site || process.env.GSC_SITE_URL || "",
    sitemapUrl: args.sitemap,
    dryRun: args.dryRun,
  }).catch((error) => {
    console.error(error instanceof Error ? error.message : "GSC sitemap submission failed");
    process.exitCode = 1;
  });
}
