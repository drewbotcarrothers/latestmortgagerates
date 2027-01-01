import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { blogPosts } from "../content/blog.ts";
import { bankOfCanadaMortgage } from "../content/guides/bankOfCanadaMortgage.ts";
import { RATE_CONTEXT } from "../content/guides/shared.ts";
import {
  BOC_JAN_2027_PREVIEW_SLUG,
  bocJan2027PreviewPost,
  buildJan2027ScenarioRows,
} from "./bocJan2027Preview.ts";
import { UPCOMING_BOC_DATES_2027 } from "./marketDrivers.ts";
import { isIndexablePath } from "./sitemapFilter.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

function read(path: string): string {
  return readFileSync(join(root, path), "utf8");
}

describe("January 2027 freshness and BoC decision preview", () => {
  it("computes accurate Canadian semi-annual Cut / Hold / Hike scenarios on $500k", () => {
    const rows = buildJan2027ScenarioRows({
      policyRate: 2.75,
      primeRate: 4.95,
      baseVariableRate: 4.15,
      balance: 500_000,
      amortizationYears: 25,
    });
    assert.equal(rows.length, 3);
    const [cut, hold, hike] = rows;
    assert.equal(cut.policyRate, 2.5);
    assert.equal(cut.primeRate, 4.7);
    assert.equal(hold.monthlyDeltaVsHold, 0);
    assert.ok(cut.monthlyDeltaVsHold < -50 && cut.monthlyDeltaVsHold > -85);
    assert.ok(hike.monthlyDeltaVsHold > 50 && hike.monthlyDeltaVsHold < 85);
    assert.equal(hike.policyRate, 3.0);
    assert.equal(hike.primeRate, 5.2);
  });

  it("publishes the Jan 27, 2027 BoC preview post as an indexable top blog entry", () => {
    const post = bocJan2027PreviewPost();
    assert.equal(post.slug, BOC_JAN_2027_PREVIEW_SLUG);
    assert.equal(post.author, "Andrew");
    assert.equal(post.date, "2027-01-01");
    assert.equal(blogPosts[0].slug, BOC_JAN_2027_PREVIEW_SLUG);
    assert.equal(isIndexablePath(`/blog/${BOC_JAN_2027_PREVIEW_SLUG}/`), true);
    assert.match(post.content, /January 27, 2027/);
    assert.match(post.content, /\/mortgage-market-drivers\//);
    assert.match(post.content, /\/tools\/renewal-payment-shock-calculator\//);
    assert.match(post.content, /\/mortgage-renewal-wave-tracker\//);
    assert.doesNotMatch(post.content, /reddit|redflagdeals|red flag deals|\brfd\b|carrothers/i);
  });

  it("keeps 2027 BoC dates, RATE_CONTEXT, and evergreen pages fresh for 2027", () => {
    assert.equal(UPCOMING_BOC_DATES_2027[0], "January 27, 2027");
    assert.equal(UPCOMING_BOC_DATES_2027[1], "March 3, 2027");
    assert.equal(UPCOMING_BOC_DATES_2027[2], "April 28, 2027");
    assert.equal(UPCOMING_BOC_DATES_2027[4], "July 21, 2027");

    assert.match(RATE_CONTEXT, /December 9, 2026/);
    assert.match(RATE_CONTEXT, /January 27, 2027/);
    assert.match(bankOfCanadaMortgage.metaTitle, /2027/);
    assert.match(read("src/pages/tools/cmhc-insurance-calculator/index.astro"), /Premium Rates 2027/);
    assert.doesNotMatch(read("src/components/RefinanceCalculator.tsx"), /March 2026|~3\.64%|~3\.40%/);
    assert.match(read("src/views/rates/VariablePage.tsx"), /variable or fixed in 2027/);
  });
});
