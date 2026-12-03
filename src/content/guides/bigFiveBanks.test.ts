import assert from "node:assert/strict";
import { test } from "node:test";
import { bigFiveBanks } from "./bigFiveBanks.ts";
import { guideWordCount } from "./shared.ts";
import {
  BIG5_SLUGS,
  communityRates,
  formatRate,
  formatSpread,
  lenderBySlug,
  lenderName,
  publicLenderProducts,
} from "../../lib/communityRates.ts";

const body = `${JSON.stringify(bigFiveBanks.sections)}\n${JSON.stringify(bigFiveBanks.faqs)}\n${JSON.stringify(bigFiveBanks.howTo)}`;
const minN = communityRates.thresholds.publicMinN;

function publishedFiveYearFixed() {
  return BIG5_SLUGS.flatMap((slug) => {
    const lender = lenderBySlug(slug);
    const products = lender
      ? publicLenderProducts(lender).filter((product) => product.termMonths === 60 && product.rateType === "fixed")
      : [];
    return products.map((product) => ({ name: ({rbc:"RBC",td:"TD",scotiabank:"Scotiabank",bmo:"BMO",cibc:"CIBC"} as Record<string,string>)[slug] ?? lenderName(slug), product }));
  });
}

test("the Big 5 guide loads and stays in the longform word-count range", () => {
  const words = guideWordCount(bigFiveBanks);
  assert.ok(words >= 2200 && words <= 2600, `big-5-bank-mortgages-compared is ${words} words`);
});

test("5-year fixed discount copy is derived from the current file and states N of the public minimum", () => {
  assert.match(body, new RegExp(`N of ${minN}`));
  assert.match(body, new RegExp(`at least ${minN} reports`));
  assert.equal(/reddit|redflagdeals|red flag deals|\brfd\b/i.test(body), false);
  assert.equal(/Andrew [A-Z]/.test(body), false);

  const published = publishedFiveYearFixed();
  if (published.length === 0) {
    assert.match(body, /does not quote a 5-year fixed discount/);
    assert.doesNotMatch(body, /so (that|those) 5-year fixed discount/);
    return;
  }

  for (const row of published) {
    assert.ok(body.includes(row.name), row.name);
    assert.ok(body.includes(`N = ${row.product.n}`), `N = ${row.product.n}`);
    assert.ok(body.includes(formatRate(row.product.reportedMedian)), formatRate(row.product.reportedMedian));
    assert.ok(body.includes(formatRate(row.product.postedRate)), String(row.product.postedRate));
    assert.ok(body.includes(formatSpread(row.product.spreadVsPosted)), String(row.product.spreadVsPosted));
  }
  assert.doesNotMatch(
    body,
    /None of the five banks currently has a 5-year fixed cell that clears both tests/,
  );
  assert.doesNotMatch(body, /The 5-year fixed cells at all five banks are too small/);
  assert.doesNotMatch(body, /this page does not quote a 5-year fixed discount for any of them/);
});
