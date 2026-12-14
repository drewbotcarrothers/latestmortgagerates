import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { articleJsonLd, ARTICLE_AUTHOR, ARTICLE_PUBLISHER } from "./articleSchema.ts";
import { AUTHOR_ABOUT_PARAGRAPHS, AUTHOR_EDITORIAL } from "./author.ts";
import { EDITORIAL_MASTHEAD_STATS } from "./editorialStandards.ts";
import { buildRenewalIcs, computeRenewalWindow } from "./renewalReminder.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const FORBIDDEN = /reddit|redflagdeals|red flag deals|\brfd\b|carrothers/i;

function read(rel: string): string {
  return readFileSync(join(root, rel), "utf8");
}

describe("Phase 4 E-E-A-T, hydration optimization, and conversion polish", () => {
  it("reframes trust pages around primary Canadian verification instead of AI drafting language", () => {
    const authorText = [...AUTHOR_ABOUT_PARAGRAPHS, ...AUTHOR_EDITORIAL].join("\n");
    assert.doesNotMatch(authorText, /drafted with AI assistance/i);
    assert.match(authorText, /Bank of Canada/);
    assert.match(authorText, /FCAC/);

    const editorialPages = read("src/content/editorialPages.ts");
    assert.doesNotMatch(editorialPages, /drafted with AI assistance/i);

    assert.ok(EDITORIAL_MASTHEAD_STATS.length === 4);
    assert.match(read("src/views/about/AboutPage.tsx"), /TrustMasthead/);
    assert.match(read("src/views/author/AuthorPage.tsx"), /TrustMasthead/);
    assert.match(read("src/components/EditorialByline.tsx"), /\/editorial-policy\//);
  });

  it("enriches author ProfilePage and Article JSON-LD with E-E-A-T expertise metadata", () => {
    const authorAstro = read("src/pages/author/andrew/index.astro");
    assert.match(authorAstro, /"ProfilePage"/);
    assert.match(authorAstro, /knowsAbout/);
    assert.match(authorAstro, /sameAs/);
    assert.match(authorAstro, /client:idle/);

    assert.ok(ARTICLE_AUTHOR.knowsAbout.length >= 4);
    assert.ok(ARTICLE_AUTHOR.sameAs.length >= 1);
    assert.ok(ARTICLE_PUBLISHER.sameAs.length >= 1);

    const article = articleJsonLd({
      headline: "Test Guide",
      description: "Test description",
      datePublished: "2026-12-01",
      dateModified: "2026-12-14",
      url: "https://latestmortgagerates.ca/guides/test/",
    });
    assert.equal(article.author, ARTICLE_AUTHOR);
    assert.equal(article.publisher, ARTICLE_PUBLISHER);
  });

  it("defers React hydration to client:idle on pure-prose static trust and guide pages", () => {
    const idlePages = [
      "src/pages/about/index.astro",
      "src/pages/author/andrew/index.astro",
      "src/pages/disclaimer/index.astro",
      "src/pages/privacy/index.astro",
      "src/pages/terms/index.astro",
      "src/pages/editorial-policy/index.astro",
      "src/pages/methodology/index.astro",
      "src/pages/contact/index.astro",
      "src/pages/guides/index.astro",
      "src/pages/guides/2027-mortgage-renewal-wave/index.astro",
      "src/pages/guides/mortgage-stress-test/index.astro",
    ];
    for (const page of idlePages) {
      const source = read(page);
      assert.match(source, /client:idle/, `${page} should use client:idle`);
      assert.doesNotMatch(source, /client:load/, `${page} should not block on client:load`);
    }
  });

  it("computes exact 120-day renewal shopping windows and generates valid .ics calendar files", () => {
    const win = computeRenewalWindow(2027, 6, new Date("2026-12-14T12:00:00Z"));
    assert.equal(win.renewalDateIso, "2027-06-01");
    assert.equal(win.shopStartDateIso, "2027-02-01");
    assert.equal(win.windowAlreadyOpen, false);
    assert.equal(win.daysUntilShopWindow, 49);

    const openNow = computeRenewalWindow(2027, 2, new Date("2026-12-14T12:00:00Z"));
    assert.equal(openNow.windowAlreadyOpen, true);
    assert.equal(openNow.daysUntilShopWindow, 0);

    const ics = buildRenewalIcs({ renewalYear: 2027, renewalMonth1Based: 6, targetRate: "4.25" });
    assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
    assert.match(ics, /BEGIN:VEVENT/);
    assert.match(ics, /DTSTART;VALUE=DATE:20270201/);
    assert.match(ics, /4\.25%/);
    assert.match(ics, /https:\/\/latestmortgagerates\.ca\/rates\/renewal\//);
    assert.match(ics, /END:VCALENDAR\r\n$/);
  });

  it("keeps all Phase 4 components free of forbidden terms", () => {
    const files = [
      "src/lib/editorialStandards.ts",
      "src/components/TrustMasthead.tsx",
      "src/lib/renewalReminder.ts",
      "src/components/RenewalAlertTrigger.tsx",
      "src/components/KeyTakeawaysTable.tsx",
      "src/components/GuideCTA.tsx",
    ];
    for (const rel of files) {
      assert.doesNotMatch(read(rel), FORBIDDEN, `Forbidden term in ${rel}`);
    }
  });
});
