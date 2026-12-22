import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { describe, it } from "node:test";
import {
  X_MEDIA_UPLOAD_URL,
  X_TOKEN_URL,
  X_TWEETS_URL,
  XClient,
  buildMediaUploadJsonBody,
  buildRefreshRequest,
  buildTweetPayload,
  loadImage,
  loadOAuthCredentials,
  persistRotatedTokens,
  redactSecrets,
  sniffImageMime,
} from "./x-client.ts";

const PNG_1X1 = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("loadOAuthCredentials", () => {
  it("reads the OAuth 2.0 secret names and lists missing ones without values", () => {
    assert.throws(
      () => loadOAuthCredentials({ X_CLIENT_ID: "id-only" }),
      /Missing X OAuth 2.0 secrets: X_CLIENT_SECRET, X_ACCESS_TOKEN, X_REFRESH_TOKEN/,
    );
    const creds = loadOAuthCredentials({
      X_CLIENT_ID: "cid",
      X_CLIENT_SECRET: "csecret",
      X_ACCESS_TOKEN: "access",
      X_REFRESH_TOKEN: "refresh",
    });
    assert.equal(creds.clientId, "cid");
    assert.equal(creds.refreshToken, "refresh");
  });
});

describe("buildRefreshRequest", () => {
  it("posts grant_type=refresh_token with Basic auth and no token in the URL", () => {
    const request = buildRefreshRequest({
      clientId: "client-id",
      clientSecret: "client-secret",
      refreshToken: "refresh-token-value",
    });
    assert.equal(request.url, X_TOKEN_URL);
    assert.equal(request.method, "POST");
    assert.equal(request.headers["Content-Type"], "application/x-www-form-urlencoded");
    assert.equal(
      request.headers.Authorization,
      `Basic ${Buffer.from("client-id:client-secret", "utf8").toString("base64")}`,
    );
    assert.match(request.body, /grant_type=refresh_token/);
    assert.match(request.body, /refresh_token=refresh-token-value/);
    assert.match(request.body, /client_id=client-id/);
    assert.doesNotMatch(request.url, /refresh-token-value/);
  });
});

describe("buildTweetPayload", () => {
  it("builds a text-only tweet", () => {
    assert.deepEqual(buildTweetPayload({ text: "Rates moved" }), { text: "Rates moved" });
  });

  it("attaches media.media_ids for image posts", () => {
    assert.deepEqual(
      buildTweetPayload({ text: "Comparison table", mediaIds: ["111", "222"] }),
      { text: "Comparison table", media: { media_ids: ["111", "222"] } },
    );
  });

  it("includes poll options when provided", () => {
    const payload = buildTweetPayload({
      text: "Monthly poll",
      poll: { options: ["Under 4%", "Over 6%"], duration_minutes: 10080 },
    });
    assert.deepEqual(payload.poll, { options: ["Under 4%", "Over 6%"], duration_minutes: 10080 });
  });
});

describe("media upload payload", () => {
  it("base64-encodes PNG bytes for POST /2/media/upload", () => {
    const body = buildMediaUploadJsonBody({
      bytes: PNG_1X1,
      mimeType: "image/png",
      filename: "pixel.png",
      source: "pixel.png",
    });
    assert.equal(body.media_category, "tweet_image");
    assert.equal(body.media_type, "image/png");
    assert.equal(body.media, PNG_1X1.toString("base64"));
    assert.equal(sniffImageMime(PNG_1X1), "image/png");
  });

  it("uses tweet_gif for GIF uploads", () => {
    const gif = Buffer.from("GIF89a............");
    const body = buildMediaUploadJsonBody({
      bytes: gif,
      mimeType: "image/gif",
      filename: "chart.gif",
      source: "chart.gif",
    });
    assert.equal(body.media_category, "tweet_gif");
  });
});

describe("redactSecrets", () => {
  it("never leaves token values in log text", () => {
    const previous = process.env.X_ACCESS_TOKEN;
    process.env.X_ACCESS_TOKEN = "live-access-token-value";
    try {
      const redacted = redactSecrets(
        "Authorization Bearer live-access-token-value refresh_token=abc123456",
      );
      assert.doesNotMatch(redacted, /live-access-token-value/);
      assert.match(redacted, /\[redacted\]/);
    } finally {
      if (previous === undefined) delete process.env.X_ACCESS_TOKEN;
      else process.env.X_ACCESS_TOKEN = previous;
    }
  });
});

describe("XClient auth refresh and posting", () => {
  it("refreshes on 401, retries the tweet, and persists rotated tokens", async () => {
    const calls: Array<{ url: string; auth?: string; body?: string }> = [];
    const persisted: Array<{ accessToken: string; refreshToken: string }> = [];

    const fetchImpl: typeof fetch = async (input, init) => {
      const url = String(input);
      const headers = new Headers(init?.headers);
      calls.push({
        url,
        auth: headers.get("Authorization") || undefined,
        body: typeof init?.body === "string" ? init.body : undefined,
      });

      if (url === X_TWEETS_URL && headers.get("Authorization") === "Bearer expired-access") {
        return jsonResponse(401, { title: "Unauthorized" });
      }
      if (url === X_TOKEN_URL) {
        assert.equal(headers.get("Authorization")?.startsWith("Basic "), true);
        assert.match(String(init?.body), /grant_type=refresh_token/);
        return jsonResponse(200, {
          token_type: "bearer",
          expires_in: 7200,
          access_token: "fresh-access",
          refresh_token: "fresh-refresh",
        });
      }
      if (url === X_TWEETS_URL && headers.get("Authorization") === "Bearer fresh-access") {
        const payload = JSON.parse(String(init?.body));
        assert.equal(payload.text, "Hello");
        assert.deepEqual(payload.media.media_ids, ["999"]);
        return jsonResponse(201, { data: { id: "tweet-1" } });
      }
      if (url === X_MEDIA_UPLOAD_URL) {
        const payload = JSON.parse(String(init?.body));
        assert.equal(payload.media_category, "tweet_image");
        assert.equal(payload.media, PNG_1X1.toString("base64"));
        return jsonResponse(200, { data: { id: "999" } });
      }
      return jsonResponse(500, { title: `unexpected ${url}` });
    };

    const client = new XClient(
      {
        clientId: "cid",
        clientSecret: "csecret",
        accessToken: "expired-access",
        refreshToken: "old-refresh",
      },
      {
        fetchImpl,
        persistTokens: async (tokens) => {
          persisted.push(tokens);
          return true;
        },
      },
    );

    const id = await client.postText("Hello", {
      bytes: PNG_1X1,
      mimeType: "image/png",
      filename: "pixel.png",
      source: "pixel.png",
    });

    assert.equal(id, "tweet-1");
    assert.equal(persisted.length, 1);
    assert.deepEqual(persisted[0], { accessToken: "fresh-access", refreshToken: "fresh-refresh" });
    assert.equal(client.getAccessToken(), "fresh-access");
    assert.ok(calls.some((call) => call.url === X_TOKEN_URL));
  });
});

describe("persistRotatedTokens", () => {
  it("warns without printing token values when GH_SECRETS_PAT is missing", async () => {
    const warnings: string[] = [];
    const original = console.warn;
    console.warn = (...args: unknown[]) => {
      warnings.push(args.map(String).join(" "));
    };
    try {
      const persisted = await persistRotatedTokens(
        { accessToken: "new-access-token-value", refreshToken: "new-refresh-token-value" },
        { env: {} },
      );
      assert.equal(persisted, false);
      const joined = warnings.join("\n");
      assert.match(joined, /GH_SECRETS_PAT is not set/);
      assert.doesNotMatch(joined, /new-access-token-value/);
      assert.doesNotMatch(joined, /new-refresh-token-value/);
    } finally {
      console.warn = original;
    }
  });
});

describe("loadImage", () => {
  it("loads a PNG from a repo path", async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "x-image-"));
    const filePath = path.join(dir, "table.png");
    fs.writeFileSync(filePath, PNG_1X1);
    const image = await loadImage(filePath);
    assert.equal(image.mimeType, "image/png");
    assert.equal(image.bytes.length, PNG_1X1.length);
  });
});
