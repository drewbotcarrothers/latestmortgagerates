import assert from "node:assert/strict";
import { createVerify, generateKeyPairSync } from "node:crypto";
import { describe, it } from "node:test";
import {
  DEFAULT_SITEMAP_URL,
  GOOGLE_TOKEN_ENDPOINT,
  buildSitemapEndpoint,
  createServiceAccountJwt,
  parseServiceAccount,
  submitGscSitemap,
} from "./gsc-sitemap.mjs";

const { privateKey, publicKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  privateKeyEncoding: { type: "pkcs8", format: "pem" },
  publicKeyEncoding: { type: "spki", format: "pem" },
});

const SAMPLE_KEY_JSON = JSON.stringify({
  client_email: "gsc-bot@example-project.iam.gserviceaccount.com",
  private_key: privateKey,
  token_uri: GOOGLE_TOKEN_ENDPOINT,
});

describe("Google Search Console sitemap submitter", () => {
  it("parses raw JSON and base64-encoded service account keys", () => {
    const raw = parseServiceAccount(SAMPLE_KEY_JSON);
    assert.equal(raw?.clientEmail, "gsc-bot@example-project.iam.gserviceaccount.com");
    assert.ok(raw?.privateKey.includes("BEGIN PRIVATE KEY"));

    const b64 = Buffer.from(SAMPLE_KEY_JSON, "utf8").toString("base64");
    const decoded = parseServiceAccount(b64);
    assert.equal(decoded?.clientEmail, raw?.clientEmail);

    assert.equal(parseServiceAccount(""), null);
    assert.throws(() => parseServiceAccount("{bad-json"), /parsed as JSON/);
    assert.throws(() => parseServiceAccount(JSON.stringify({ client_email: "a@b.c" })), /private_key/);
  });

  it("signs a verifiable RS256 OAuth2 JWT assertion", () => {
    const jwt = createServiceAccountJwt({
      clientEmail: "gsc-bot@example-project.iam.gserviceaccount.com",
      privateKey,
      nowSeconds: 1_800_000_000,
    });
    const parts = jwt.split(".");
    assert.equal(parts.length, 3);

    const header = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    assert.equal(header.alg, "RS256");
    assert.equal(payload.iss, "gsc-bot@example-project.iam.gserviceaccount.com");
    assert.equal(payload.exp - payload.iat, 3600);

    const verifier = createVerify("RSA-SHA256");
    verifier.update(`${parts[0]}.${parts[1]}`);
    verifier.end();
    assert.equal(verifier.verify(publicKey, Buffer.from(parts[2], "base64url")), true);
  });

  it("skips cleanly when GSC_SERVICE_ACCOUNT_JSON is unset", async () => {
    const res = await submitGscSitemap({ serviceAccountJson: "" });
    assert.equal(res.skipped, true);
    assert.equal(res.submitted, false);
  });

  it("exchanges JWT for token and falls back from sc-domain to URL-prefix property on 403", async () => {
    const calls: { url: string; method: string }[] = [];
    const mockFetch = async (url: string, init: { method?: string }) => {
      calls.push({ url, method: init.method || "GET" });
      if (url === GOOGLE_TOKEN_ENDPOINT) {
        return {
          ok: true,
          status: 200,
          json: async () => ({ access_token: "test-access-token" }),
        };
      }
      if (url.includes(encodeURIComponent("sc-domain:latestmortgagerates.ca"))) {
        return { ok: false, status: 403, text: async () => "Forbidden" };
      }
      return { ok: true, status: 204, text: async () => "" };
    };

    const res = await submitGscSitemap({
      serviceAccountJson: SAMPLE_KEY_JSON,
      fetchImpl: mockFetch as typeof fetch,
    });

    assert.equal(res.submitted, true);
    assert.equal(res.siteUrl, "https://latestmortgagerates.ca/");
    assert.equal(calls.length, 3);
    assert.equal(calls[0].method, "POST");
    assert.equal(calls[1].method, "PUT");
    assert.equal(
      calls[2].url,
      buildSitemapEndpoint("https://latestmortgagerates.ca/", DEFAULT_SITEMAP_URL),
    );
  });

  it("throws when Google returns a hard failure", async () => {
    const mockFetch = async (url: string) => {
      if (url === GOOGLE_TOKEN_ENDPOINT) {
        return { ok: true, status: 200, json: async () => ({ access_token: "tok" }) };
      }
      return { ok: false, status: 500, text: async () => "Server Error" };
    };

    await assert.rejects(
      () =>
        submitGscSitemap({
          serviceAccountJson: SAMPLE_KEY_JSON,
          siteUrl: "https://latestmortgagerates.ca/",
          fetchImpl: mockFetch as typeof fetch,
        }),
      /HTTP 500/,
    );
  });
});
