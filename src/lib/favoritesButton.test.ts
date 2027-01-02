import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// Markup comes from Google's guide:
// https://developers.google.com/search/docs/appearance/favorites
const layout = readFileSync(new URL("../layouts/BaseLayout.astro", import.meta.url), "utf8");
const footer = readFileSync(new URL("../components/Footer.tsx", import.meta.url), "utf8");

test("layout loads Google's favorites library once, async, on indexable pages", () => {
  const tag = '<script async src="https://news.google.com/swg/js/v1/publisher.js"></script>';
  assert.equal(layout.split(tag).length - 1, 1);
  assert.match(layout, /\{!noIndex && \(\s*<script async src="https:\/\/news\.google\.com\/swg\/js\/v1\/publisher\.js">/);
});

test("footer renders the google-add-preferred-source-btn container with the light theme", () => {
  assert.match(footer, /google-add-preferred-source-btn=""/);
  assert.match(footer, /data-theme="light"/);
});
