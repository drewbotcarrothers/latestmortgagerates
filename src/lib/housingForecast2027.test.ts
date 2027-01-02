import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { DATA_LINKS } from "./dataLinks.ts";
import {
  HOUSING_FAQS,
  HOUSING_FORECAST_PATH,
  SCORE_TALLY,
  SCORECARD,
  housingFaqJsonLd,
} from "./housingForecast2027.ts";
import { buildLlmsTxt } from "./llmsTxt.ts";
import { isIndexablePath } from "./sitemapFilter.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const forbidden = /reddit|redflagdeals|red flag deals|\brfd\b|carrothers|>20%/i;

function read(path: string): string {
  return readFileSync(join(root, path), "utf8");
}

describe("2027 housing forecast scorecard", () => {
  it("rates eight factors with the published tally", () => {
    assert.equal(SCORECARD.length, 8);
    assert.deepEqual(
      SCORECARD.map((factor) => factor.rating),
      ["Mild down", "Neutral", "Mild up", "Mild up", "Mild up", "Mild up", "Mild down", "Mild down"],
    );
    assert.equal(SCORE_TALLY.mildUp, 4);
    assert.equal(SCORE_TALLY.neutral, 1);
    assert.equal(SCORE_TALLY.mildDown, 3);
  });

  it("publishes an indexable page with article and FAQ schema, and a one-line YouTube slot", () => {
    assert.equal(isIndexablePath(HOUSING_FORECAST_PATH), true);
    assert.ok(DATA_LINKS.some((link) => link.href === HOUSING_FORECAST_PATH));
    assert.ok(buildLlmsTxt().includes(HOUSING_FORECAST_PATH));

    const page = read("src/pages/housing-market-forecast-2027/index.astro");
    const view = read("src/views/data/HousingForecast2027Page.tsx");
    const blob = `${page}\n${view}\n${read("src/lib/housingForecast2027.ts")}`;

    assert.match(page, /canonical=\{HOUSING_FORECAST_URL\}/);
    assert.match(page, /articleJsonLd/);
    assert.match(page, /housingFaqJsonLd/);
    assert.match(page, /const YOUTUBE_VIDEO_ID = "BnerVZMXVh4"/);
    assert.match(page, /YouTubeEmbed/);
    assert.match(view, /about \$662,000/);
    assert.match(view, /Insured \(under 20% down\)/);
    assert.match(view, /Uninsured \(20%\+ down\)/);
    assert.match(view, /not financial advice/);
    assert.match(view, /Kalshi/);
    assert.match(view, /Polymarket/);
    assert.match(view, /BlueGamma/);
    assert.match(view, /380,000/);
    assert.match(view, /370,000/);
    assert.equal(HOUSING_FAQS.length, 6);
    assert.equal(housingFaqJsonLd()["@type"], "FAQPage");
    assert.equal(forbidden.test(blob), false);
    assert.match(read("src/components/Navigation.tsx"), /\/housing-market-forecast-2027\//);
    assert.match(read("src/views/data/ForecastPage.tsx"), /\/housing-market-forecast-2027\//);
    assert.match(read("src/views/blog/BlogIndex.tsx"), /\/housing-market-forecast-2027\//);
  });
});
