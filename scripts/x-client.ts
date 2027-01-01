/**
 * X (Twitter) API v2 client using OAuth 2.0 User Context.
 *
 * Auth secrets: X_CLIENT_ID, X_CLIENT_SECRET, X_ACCESS_TOKEN, X_REFRESH_TOKEN.
 * Access tokens expire (~2h). Refresh via POST https://api.x.com/2/oauth2/token.
 * Refresh tokens rotate: persist the new pair when GH_SECRETS_PAT (or GH_PAT) is set.
 *
 * Never log token values. Call redactSecrets() before printing errors.
 */

import { spawn } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

export const X_TOKEN_URL = "https://api.x.com/2/oauth2/token";
export const X_TWEETS_URL = "https://api.x.com/2/tweets";
export const X_MEDIA_UPLOAD_URL = "https://api.x.com/2/media/upload";
export const X_MEDIA_INIT_URL = "https://api.x.com/2/media/upload/initialize";
export const SITE_ORIGIN = "https://latestmortgagerates.ca";
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;
export const GIF_MAX_BYTES = 15 * 1024 * 1024;
export const TWEET_CHAR_LIMIT = 280;

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const SECRET_ENV_NAMES = [
  "X_CLIENT_ID",
  "X_CLIENT_SECRET",
  "X_ACCESS_TOKEN",
  "X_REFRESH_TOKEN",
  "GH_SECRETS_PAT",
  "GH_PAT",
  "GITHUB_TOKEN",
  "TWITTER_API_KEY",
  "TWITTER_API_SECRET",
  "TWITTER_ACCESS_TOKEN",
  "TWITTER_ACCESS_SECRET",
  "FACEBOOK_PAGE_ACCESS_TOKEN",
] as const;

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
};

const EXT_BY_MIME: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/gif": ".gif",
  "image/webp": ".webp",
};

export type FetchLike = typeof fetch;

export interface XOAuthCredentials {
  clientId: string;
  clientSecret: string;
  accessToken: string;
  refreshToken: string;
}

export interface TokenRefreshResult {
  accessToken: string;
  refreshToken: string;
  expiresIn?: number;
  rotated: boolean;
}

export interface LoadedImage {
  bytes: Buffer;
  mimeType: string;
  filename: string;
  source: string;
}

export interface TweetPoll {
  options: string[];
  duration_minutes: number;
}

export interface CreateTweetInput {
  text: string;
  mediaIds?: string[];
  poll?: TweetPoll;
}

export interface XClientOptions {
  fetchImpl?: FetchLike;
  persistTokens?: (tokens: { accessToken: string; refreshToken: string }) => Promise<boolean>;
  now?: () => number;
}

export class XApiError extends Error {
  readonly status: number;
  readonly detail: string;

  constructor(message: string, status: number, detail = "") {
    super(message);
    this.name = "XApiError";
    this.status = status;
    this.detail = detail;
  }
}

function envValue(name: string, env: NodeJS.ProcessEnv = process.env): string {
  return env[name]?.trim() || "";
}

export function envFlag(name: string, env: NodeJS.ProcessEnv = process.env): boolean {
  const value = env[name];
  if (!value) return false;
  return ["1", "true", "yes", "on"].includes(value.toLowerCase());
}

export function secretsPat(env: NodeJS.ProcessEnv = process.env): string {
  return envValue("GH_SECRETS_PAT", env) || envValue("GH_PAT", env);
}

export function loadOAuthCredentials(env: NodeJS.ProcessEnv = process.env): XOAuthCredentials {
  const clientId = envValue("X_CLIENT_ID", env);
  const clientSecret = envValue("X_CLIENT_SECRET", env);
  const accessToken = envValue("X_ACCESS_TOKEN", env);
  const refreshToken = envValue("X_REFRESH_TOKEN", env);
  const missing = [
    ["X_CLIENT_ID", clientId],
    ["X_CLIENT_SECRET", clientSecret],
    ["X_ACCESS_TOKEN", accessToken],
    ["X_REFRESH_TOKEN", refreshToken],
  ]
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missing.length > 0) {
    throw new Error(
      `Missing X OAuth 2.0 secrets: ${missing.join(", ")}. `
        + "Set X_CLIENT_ID, X_CLIENT_SECRET, X_ACCESS_TOKEN, and X_REFRESH_TOKEN.",
    );
  }

  return { clientId, clientSecret, accessToken, refreshToken };
}

export function collectSecretValues(env: NodeJS.ProcessEnv = process.env): string[] {
  const values = new Set<string>();
  for (const name of SECRET_ENV_NAMES) {
    const value = env[name]?.trim();
    if (value && value.length >= 6) values.add(value);
  }
  return [...values];
}

export function redactSecrets(input: unknown, extraSecrets: string[] = []): string {
  let text: string;
  if (input instanceof Error) {
    text = `${input.name}: ${input.message}`;
  } else if (typeof input === "string") {
    text = input;
  } else {
    try {
      text = JSON.stringify(input);
    } catch {
      text = String(input);
    }
  }

  const secrets = [...collectSecretValues(), ...extraSecrets.filter((value) => value && value.length >= 6)];
  secrets.sort((a, b) => b.length - a.length);
  for (const secret of secrets) {
    if (!secret) continue;
    text = text.split(secret).join("[redacted]");
  }

  text = text.replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [redacted]");
  text = text.replace(/Basic\s+[A-Za-z0-9+/=]+/gi, "Basic [redacted]");
  text = text.replace(/(refresh_token|access_token|client_secret)=([^&\s]+)/gi, "$1=[redacted]");
  return text;
}

export function basicAuthHeader(clientId: string, clientSecret: string): string {
  return `Basic ${Buffer.from(`${clientId}:${clientSecret}`, "utf8").toString("base64")}`;
}

export function buildRefreshRequest(credentials: Pick<XOAuthCredentials, "clientId" | "clientSecret" | "refreshToken">): {
  url: string;
  method: "POST";
  headers: Record<string, string>;
  body: string;
} {
  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: credentials.refreshToken,
    client_id: credentials.clientId,
  });
  return {
    url: X_TOKEN_URL,
    method: "POST",
    headers: {
      Authorization: basicAuthHeader(credentials.clientId, credentials.clientSecret),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  };
}

export function buildTweetPayload(input: CreateTweetInput): Record<string, unknown> {
  const text = input.text ?? "";
  if (!text.trim() && !(input.mediaIds && input.mediaIds.length > 0)) {
    throw new Error("Tweet text is required unless media is attached");
  }
  if (text.length > TWEET_CHAR_LIMIT) {
    throw new Error(`Tweet is ${text.length} characters; X limit is ${TWEET_CHAR_LIMIT}`);
  }

  const payload: Record<string, unknown> = { text };
  if (input.mediaIds && input.mediaIds.length > 0) {
    if (input.mediaIds.length > 4) {
      throw new Error("X allows at most 4 images per post");
    }
    payload.media = { media_ids: input.mediaIds.map(String) };
  }
  if (input.poll) {
    payload.poll = {
      options: input.poll.options,
      duration_minutes: input.poll.duration_minutes,
    };
  }
  return payload;
}

export function mediaCategoryForMime(mimeType: string): "tweet_image" | "tweet_gif" {
  return mimeType === "image/gif" ? "tweet_gif" : "tweet_image";
}

export function buildMediaUploadJsonBody(image: LoadedImage): {
  media: string;
  media_category: "tweet_image" | "tweet_gif";
  media_type: string;
} {
  return {
    media: image.bytes.toString("base64"),
    media_category: mediaCategoryForMime(image.mimeType),
    media_type: image.mimeType,
  };
}

export function sniffImageMime(bytes: Buffer, fallback = ""): string {
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return "image/png";
  }
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  if (bytes.length >= 6) {
    const header = bytes.subarray(0, 6).toString("ascii");
    if (header === "GIF87a" || header === "GIF89a") return "image/gif";
  }
  if (
    bytes.length >= 12
    && bytes.subarray(0, 4).toString("ascii") === "RIFF"
    && bytes.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }
  return fallback;
}

export function mimeFromPath(filePath: string): string {
  return MIME_BY_EXT[path.extname(filePath).toLowerCase()] || "";
}

export function assertSupportedImage(bytes: Buffer, mimeType: string): void {
  if (!EXT_BY_MIME[mimeType]) {
    throw new Error(`Unsupported image type ${mimeType || "(unknown)"}. Use PNG, JPEG, GIF, or WebP.`);
  }
  const max = mimeType === "image/gif" ? GIF_MAX_BYTES : IMAGE_MAX_BYTES;
  if (bytes.length > max) {
    throw new Error(`Image is ${bytes.length} bytes; X limit is ${max} bytes for ${mimeType}`);
  }
}

function githubRepo(env: NodeJS.ProcessEnv = process.env): { owner: string; repo: string } | null {
  const full = envValue("GITHUB_REPOSITORY", env);
  if (full.includes("/")) {
    const [owner, repo] = full.split("/");
    if (owner && repo) return { owner, repo };
  }
  return null;
}

function runGhSecretSet(name: string, value: string, pat: string, repo: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn("gh", ["secret", "set", name, "--repo", repo], {
      env: { ...process.env, GH_TOKEN: pat, GITHUB_TOKEN: pat },
      stdio: ["pipe", "pipe", "pipe"],
    });
    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`gh secret set ${name} failed (${code}): ${redactSecrets(stderr, [pat, value])}`));
    });
    child.stdin.write(value);
    child.stdin.end();
  });
}

interface LibsodiumWrappers {
  ready: Promise<void>;
  base64_variants: { ORIGINAL: number };
  from_base64(input: string, variant?: number): Uint8Array;
  from_string(input: string): Uint8Array;
  crypto_box_seal(message: Uint8Array, publicKey: Uint8Array): Uint8Array;
  to_base64(input: Uint8Array, variant?: number): string;
}

async function encryptGithubSecret(publicKeyB64: string, secret: string): Promise<string> {
  const moduleName = "libsodium-wrappers";
  const sodium = (await import(moduleName)) as LibsodiumWrappers;
  await sodium.ready;
  const key = sodium.from_base64(publicKeyB64, sodium.base64_variants.ORIGINAL);
  const sealed = sodium.crypto_box_seal(sodium.from_string(secret), key);
  return sodium.to_base64(sealed, sodium.base64_variants.ORIGINAL);
}

async function persistViaGithubApi(
  tokens: { accessToken: string; refreshToken: string },
  pat: string,
  fetchImpl: FetchLike,
): Promise<void> {
  const repo = githubRepo();
  if (!repo) {
    throw new Error("GITHUB_REPOSITORY is not set; cannot persist rotated X tokens");
  }

  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${pat}`,
    "X-GitHub-Api-Version": "2022-11-28",
  };

  const keyResponse = await fetchImpl(
    `https://api.github.com/repos/${repo.owner}/${repo.repo}/actions/secrets/public-key`,
    { headers },
  );
  if (!keyResponse.ok) {
    throw new Error(`GitHub public-key request failed (${keyResponse.status})`);
  }
  const keyPayload = await keyResponse.json() as { key?: string; key_id?: string };
  if (!keyPayload.key || !keyPayload.key_id) {
    throw new Error("GitHub public-key response was missing key material");
  }

  const updates: Array<[string, string]> = [
    ["X_ACCESS_TOKEN", tokens.accessToken],
    ["X_REFRESH_TOKEN", tokens.refreshToken],
  ];

  for (const [name, value] of updates) {
    const encrypted = await encryptGithubSecret(keyPayload.key, value);
    const put = await fetchImpl(
      `https://api.github.com/repos/${repo.owner}/${repo.repo}/actions/secrets/${name}`,
      {
        method: "PUT",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ encrypted_value: encrypted, key_id: keyPayload.key_id }),
      },
    );
    if (!put.ok && put.status !== 201 && put.status !== 204) {
      throw new Error(`GitHub secret update failed for ${name} (${put.status})`);
    }
  }
}

export async function persistRotatedTokens(
  tokens: { accessToken: string; refreshToken: string },
  options: { fetchImpl?: FetchLike; env?: NodeJS.ProcessEnv } = {},
): Promise<boolean> {
  const env = options.env ?? process.env;
  const pat = secretsPat(env);
  if (!pat) {
    console.warn(
      "⚠️ X OAuth refresh tokens rotate on every refresh, but GH_SECRETS_PAT is not set. "
        + "This run can still post, but the next scheduled run may fail after the refresh token is invalidated. "
        + "Add a GitHub PAT as the Actions secret GH_SECRETS_PAT with permission to write repository Actions secrets "
        + "(classic PAT: repo scope; fine-grained PAT: Secrets read/write). "
        + "Until then, copy the newly issued X_ACCESS_TOKEN and X_REFRESH_TOKEN into GitHub secrets after a refresh. "
        + "Token values are never printed.",
    );
    return false;
  }

  const repo = envValue("GITHUB_REPOSITORY", env);
  try {
    if (repo) {
      try {
        await runGhSecretSet("X_ACCESS_TOKEN", tokens.accessToken, pat, repo);
        await runGhSecretSet("X_REFRESH_TOKEN", tokens.refreshToken, pat, repo);
        console.log("✅ Persisted rotated X_ACCESS_TOKEN and X_REFRESH_TOKEN to GitHub Actions secrets");
        return true;
      } catch (ghError) {
        console.warn(`⚠️ gh secret set unavailable or failed; trying the GitHub API (${redactSecrets(ghError, [pat])})`);
      }
    }
    await persistViaGithubApi(tokens, pat, options.fetchImpl ?? fetch);
    console.log("✅ Persisted rotated X_ACCESS_TOKEN and X_REFRESH_TOKEN to GitHub Actions secrets");
    return true;
  } catch (error) {
    console.warn(
      `⚠️ Could not persist rotated X tokens (${redactSecrets(error, [pat, tokens.accessToken, tokens.refreshToken])}). `
        + "The post can still succeed in this run. Update X_ACCESS_TOKEN and X_REFRESH_TOKEN in GitHub secrets before the next run.",
    );
    return false;
  }
}

async function readJsonSafe(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { message: text.slice(0, 300) };
  }
}

function problemDetail(payload: unknown): string {
  if (!payload || typeof payload !== "object") return "";
  const record = payload as Record<string, unknown>;
  if (typeof record.detail === "string") return record.detail;
  if (typeof record.title === "string") return record.title;
  if (typeof record.message === "string") return record.message;
  if (Array.isArray(record.errors) && record.errors[0] && typeof record.errors[0] === "object") {
    const first = record.errors[0] as Record<string, unknown>;
    if (typeof first.detail === "string") return first.detail;
    if (typeof first.message === "string") return first.message;
  }
  return "";
}

export class XClient {
  private credentials: XOAuthCredentials;
  private readonly fetchImpl: FetchLike;
  private readonly persistTokens: (tokens: { accessToken: string; refreshToken: string }) => Promise<boolean>;
  private refreshed = false;

  constructor(credentials: XOAuthCredentials, options: XClientOptions = {}) {
    this.credentials = { ...credentials };
    this.fetchImpl = options.fetchImpl ?? fetch;
    this.persistTokens = options.persistTokens ?? ((tokens) => persistRotatedTokens(tokens, { fetchImpl: this.fetchImpl }));
  }

  static fromEnv(options: XClientOptions = {}): XClient {
    return new XClient(loadOAuthCredentials(), options);
  }

  getAccessToken(): string {
    return this.credentials.accessToken;
  }

  async refreshAccessToken(): Promise<TokenRefreshResult> {
    const request = buildRefreshRequest(this.credentials);
    const response = await this.fetchImpl(request.url, {
      method: request.method,
      headers: request.headers,
      body: request.body,
    });
    const payload = await readJsonSafe(response) as {
      access_token?: string;
      refresh_token?: string;
      expires_in?: number;
      error?: string;
      error_description?: string;
    };

    if (!response.ok || !payload.access_token) {
      const detail = payload.error_description || payload.error || problemDetail(payload) || `HTTP ${response.status}`;
      throw new XApiError(`X OAuth token refresh failed: ${detail}`, response.status, detail);
    }

    const nextRefresh = payload.refresh_token || this.credentials.refreshToken;
    const rotated = Boolean(payload.refresh_token && payload.refresh_token !== this.credentials.refreshToken);
    this.credentials.accessToken = payload.access_token;
    this.credentials.refreshToken = nextRefresh;
    process.env.X_ACCESS_TOKEN = payload.access_token;
    process.env.X_REFRESH_TOKEN = nextRefresh;
    this.refreshed = true;

    if (rotated || payload.refresh_token) {
      await this.persistTokens({
        accessToken: this.credentials.accessToken,
        refreshToken: this.credentials.refreshToken,
      });
    }

    console.log("🔐 Refreshed X OAuth 2.0 access token");
    return {
      accessToken: this.credentials.accessToken,
      refreshToken: this.credentials.refreshToken,
      expiresIn: payload.expires_in,
      rotated,
    };
  }

  private async authorizedFetch(url: string, init: RequestInit, retryOnUnauthorized = true): Promise<Response> {
    const headers = new Headers(init.headers);
    headers.set("Authorization", `Bearer ${this.credentials.accessToken}`);
    const response = await this.fetchImpl(url, { ...init, headers });
    if (response.status === 401 && retryOnUnauthorized && !this.refreshed) {
      console.log("🔐 X access token was rejected; refreshing");
      await this.refreshAccessToken();
      return this.authorizedFetch(url, init, false);
    }
    return response;
  }

  async uploadMedia(image: LoadedImage): Promise<string> {
    assertSupportedImage(image.bytes, image.mimeType);
    const jsonBody = buildMediaUploadJsonBody(image);
    const response = await this.authorizedFetch(X_MEDIA_UPLOAD_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(jsonBody),
    });
    const payload = await readJsonSafe(response) as { data?: { id?: string; media_id?: string } };
    const mediaId = payload.data?.id || payload.data?.media_id;
    if (response.ok && mediaId) {
      await this.waitForMediaReady(String(mediaId), payload);
      console.log(`🖼️ Uploaded media (${image.mimeType}, ${image.bytes.length} bytes)`);
      return String(mediaId);
    }

    // Fallback to the chunked initialize/append/finalize flow for this API version.
    console.warn(`⚠️ Simple media upload returned ${response.status}; trying chunked upload`);
    return this.uploadMediaChunked(image);
  }

  private async uploadMediaChunked(image: LoadedImage): Promise<string> {
    const initResponse = await this.authorizedFetch(X_MEDIA_INIT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        media_type: image.mimeType,
        total_bytes: image.bytes.length,
        media_category: mediaCategoryForMime(image.mimeType),
      }),
    });
    const initPayload = await readJsonSafe(initResponse) as { data?: { id?: string } };
    const mediaId = initPayload.data?.id;
    if (!initResponse.ok || !mediaId) {
      throw new XApiError(
        `X media initialize failed: ${problemDetail(initPayload) || initResponse.status}`,
        initResponse.status,
        problemDetail(initPayload),
      );
    }

    const form = new FormData();
    form.set("segment_index", "0");
    form.set("media", new Blob([new Uint8Array(image.bytes)], { type: image.mimeType }), image.filename);
    const appendResponse = await this.authorizedFetch(`${X_MEDIA_UPLOAD_URL}/${mediaId}/append`, {
      method: "POST",
      body: form,
    });
    if (!appendResponse.ok) {
      const appendPayload = await readJsonSafe(appendResponse);
      throw new XApiError(
        `X media append failed: ${problemDetail(appendPayload) || appendResponse.status}`,
        appendResponse.status,
        problemDetail(appendPayload),
      );
    }

    const finalizeResponse = await this.authorizedFetch(`${X_MEDIA_UPLOAD_URL}/${mediaId}/finalize`, {
      method: "POST",
    });
    const finalizePayload = await readJsonSafe(finalizeResponse);
    if (!finalizeResponse.ok) {
      throw new XApiError(
        `X media finalize failed: ${problemDetail(finalizePayload) || finalizeResponse.status}`,
        finalizeResponse.status,
        problemDetail(finalizePayload),
      );
    }
    await this.waitForMediaReady(String(mediaId), finalizePayload);
    console.log(`🖼️ Uploaded media via chunked flow (${image.mimeType}, ${image.bytes.length} bytes)`);
    return String(mediaId);
  }

  private async waitForMediaReady(mediaId: string, payload: unknown): Promise<void> {
    let info = processingInfo(payload);
    let attempts = 0;
    while (info && (info.state === "pending" || info.state === "in_progress") && attempts < 20) {
      const waitMs = Math.max(1, info.check_after_secs ?? 1) * 1000;
      await new Promise((resolve) => setTimeout(resolve, waitMs));
      const statusResponse = await this.authorizedFetch(
        `${X_MEDIA_UPLOAD_URL}?command=STATUS&media_id=${encodeURIComponent(mediaId)}`,
        { method: "GET" },
      );
      const statusPayload = await readJsonSafe(statusResponse);
      info = processingInfo(statusPayload);
      attempts += 1;
    }
    if (info?.state === "failed") {
      throw new XApiError("X media processing failed", 400, "processing failed");
    }
  }

  async createTweet(input: CreateTweetInput): Promise<string> {
    const payload = buildTweetPayload(input);
    const response = await this.authorizedFetch(X_TWEETS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await readJsonSafe(response) as { data?: { id?: string } };
    if (!response.ok || !body.data?.id) {
      const detail = problemDetail(body) || `HTTP ${response.status}`;
      throw new XApiError(`X post failed: ${detail}`, response.status, detail);
    }
    return body.data.id;
  }

  async postText(text: string, image?: LoadedImage | null, poll?: TweetPoll): Promise<string> {
    const mediaIds: string[] = [];
    if (image) {
      mediaIds.push(await this.uploadMedia(image));
    }
    return this.createTweet({ text, mediaIds, poll });
  }
}

function processingInfo(payload: unknown): { state?: string; check_after_secs?: number } | null {
  if (!payload || typeof payload !== "object") return null;
  const data = (payload as { data?: { processing_info?: { state?: string; check_after_secs?: number } } }).data;
  return data?.processing_info ?? null;
}

function localCandidates(imageRef: string): string[] {
  const trimmed = imageRef.trim();
  const withoutSlash = trimmed.replace(/^\/+/, "");
  return [
    path.resolve(trimmed),
    path.resolve(REPO_ROOT, trimmed),
    path.resolve(REPO_ROOT, withoutSlash),
    path.resolve(REPO_ROOT, "public", withoutSlash),
  ];
}

export async function loadImage(
  imageRef: string,
  options: { fetchImpl?: FetchLike } = {},
): Promise<LoadedImage> {
  const source = imageRef.trim();
  if (!source) {
    throw new Error("Image path or URL is empty");
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  let bytes: Buffer;
  let filename: string;
  let hintedMime = "";

  if (/^https?:\/\//i.test(source)) {
    const response = await fetchImpl(source);
    if (!response.ok) {
      throw new Error(`Could not download image (${response.status})`);
    }
    bytes = Buffer.from(await response.arrayBuffer());
    filename = path.basename(new URL(source).pathname) || "image";
    hintedMime = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  } else {
    const existing = localCandidates(source).find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
    if (existing) {
      bytes = fs.readFileSync(existing);
      filename = path.basename(existing);
      hintedMime = mimeFromPath(existing);
    } else if (source.startsWith("/")) {
      const liveUrl = `${SITE_ORIGIN}${source}`;
      return loadImage(liveUrl, options);
    } else {
      throw new Error(`Image not found: ${source}`);
    }
  }

  const mimeType = sniffImageMime(bytes, hintedMime || mimeFromPath(filename));
  assertSupportedImage(bytes, mimeType);
  return { bytes, mimeType, filename, source };
}

export async function loadOptionalImage(
  imageRef: string | undefined,
  options: { fetchImpl?: FetchLike } = {},
): Promise<LoadedImage | null> {
  const source = imageRef?.trim();
  if (!source) return null;
  return loadImage(source, options);
}

export function tweetUrl(id: string): string {
  return `https://x.com/Mortgage_RateCA/status/${id}`;
}

export async function postToX(options: {
  text: string;
  imageRef?: string;
  poll?: TweetPoll;
  dryRun?: boolean;
  client?: XClient;
}): Promise<string | null> {
  const dryRun = options.dryRun ?? envFlag("DRY_RUN");
  const image = await loadOptionalImage(options.imageRef || process.env.IMAGE || process.env.IMAGE_PATH || process.env.IMAGE_URL);
  const payload = buildTweetPayload({
    text: options.text,
    mediaIds: image ? ["dry-run-media-id"] : undefined,
    poll: options.poll,
  });

  console.log(`\n📝 X (${options.text.length} chars):`);
  console.log(options.text);
  if (image) {
    console.log(`🖼️ Image: ${image.source} (${image.mimeType}, ${image.bytes.length} bytes)`);
  }
  if (options.poll) {
    console.log(`📊 Poll: ${options.poll.options.join(" | ")}`);
  }

  if (dryRun) {
    console.log("🧪 DRY_RUN=true — not posting to X.");
    console.log(`🧪 Tweet payload keys: ${Object.keys(payload).join(", ")}`);
    return null;
  }

  const client = options.client ?? XClient.fromEnv();
  try {
    const id = await client.postText(options.text, image, options.poll);
    console.log(`✅ X post succeeded (${id})`);
    console.log(`🔗 ${tweetUrl(id)}`);
    return id;
  } catch (error) {
    console.error(`❌ X API error: ${redactSecrets(error)}`);
    throw error;
  }
}

function isExecutedDirectly(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  const thisFile = fileURLToPath(import.meta.url);
  return path.resolve(entry) === thisFile || /^x-client\.(ts|js|mts|cts)$/.test(path.basename(entry));
}

async function runSelfCheck(): Promise<void> {
  const refresh = buildRefreshRequest({
    clientId: "client-id",
    clientSecret: "client-secret",
    refreshToken: "refresh-token",
  });
  const tweet = buildTweetPayload({
    text: "Best 5-year fixed rates today",
    mediaIds: ["123"],
  });
  const png = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    "base64",
  );
  const media = buildMediaUploadJsonBody({
    bytes: png,
    mimeType: "image/png",
    filename: "pixel.png",
    source: "pixel.png",
  });

  if (refresh.url !== X_TOKEN_URL) throw new Error("refresh URL mismatch");
  if (!refresh.headers.Authorization.startsWith("Basic ")) throw new Error("refresh must use Basic auth");
  if (!refresh.body.includes("grant_type=refresh_token")) throw new Error("refresh body missing grant_type");
  if (!Array.isArray((tweet.media as { media_ids: string[] }).media_ids)) throw new Error("tweet media_ids missing");
  if (media.media_category !== "tweet_image") throw new Error("media category mismatch");
  if (sniffImageMime(png) !== "image/png") throw new Error("png sniff failed");

  const leaked = redactSecrets("token=super-secret-value", ["super-secret-value"]);
  if (leaked.includes("super-secret-value")) throw new Error("redactSecrets leaked a value");

  console.log("✅ X client dry-run self-check passed (refresh request, tweet/media payloads, redaction)");
}

if (isExecutedDirectly()) {
  runSelfCheck().catch((error) => {
    console.error(`❌ X client self-check failed: ${redactSecrets(error)}`);
    process.exit(1);
  });
}
