#!/usr/bin/env node
/**
 * Fail the build if Astro emits API paths that collide with Hostinger leftovers.
 *
 * Remote today: `api/version` is a FILE, `api/rates` is a DIRECTORY.
 * Emitting `api/version/index.html` or a file named `api/rates` causes FTP 550.
 */
import { existsSync, lstatSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { INDEXED_CITY_SLUGS } from "../src/lib/indexedCities.mjs";
import { isIndexablePath } from "../src/lib/sitemapFilter.mjs";

const dist = join(process.cwd(), "dist");
const api = join(dist, "api");

function fail(message) {
  console.error(`verify-static-api: ${message}`);
  process.exit(1);
}

function assertFile(relPath) {
  const path = join(dist, relPath);
  if (!existsSync(path)) fail(`missing ${relPath}`);
  if (!lstatSync(path).isFile()) fail(`${relPath} must be a file, not a directory`);
  return path;
}

function assertDir(relPath) {
  const path = join(dist, relPath);
  if (!existsSync(path)) fail(`missing ${relPath}`);
  if (!lstatSync(path).isDirectory()) fail(`${relPath} must be a directory`);
}

function assertNotPresent(relPath) {
  if (existsSync(join(dist, relPath))) {
    fail(`${relPath} must not exist (collides with Hostinger FTP leftovers)`);
  }
}

assertFile("api/rates.json");
assertFile("api/version.json");
assertFile("api/version");
assertDir("api/rates");
assertFile("api/rates/index.html");
assertFile("api/rates/index.json");

assertNotPresent("api/version/index.html");
assertNotPresent("api/version/index.json");

if (lstatSync(join(api, "version")).isDirectory()) {
  fail("api/version is a directory (Hostinger still has it as a file)");
}

const rates = JSON.parse(readFileSync(join(api, "rates.json"), "utf8"));
if (!Array.isArray(rates.rates) || rates.rates.length === 0) {
  fail("api/rates.json must contain a non-empty rates array");
}

const sourceRates = JSON.parse(readFileSync(join(process.cwd(), "data/rates.json"), "utf8"));
if (!Array.isArray(sourceRates)) {
  fail("data/rates.json must be an array");
}
if (rates.rates.length !== sourceRates.length) {
  fail(
    `api/rates.json has ${rates.rates.length} rows but data/rates.json has ${sourceRates.length}`,
  );
}
if (rates.meta?.total_rates !== sourceRates.length) {
  fail(
    `meta.total_rates is ${rates.meta?.total_rates} but data/rates.json has ${sourceRates.length} rows`,
  );
}

const version = JSON.parse(readFileSync(join(api, "version.json"), "utf8"));
if (!version.lastUpdated) {
  fail("api/version.json must include lastUpdated");
}

const ratesJson = readFileSync(join(api, "rates.json"), "utf8");
if (readFileSync(join(api, "rates/index.html"), "utf8") !== ratesJson) {
  fail("api/rates/index.html and api/rates.json must have the same body");
}

const versionJson = readFileSync(join(api, "version.json"), "utf8");
if (readFileSync(join(api, "version"), "utf8") !== versionJson) {
  fail("api/version and api/version.json must have the same body");
}

const htaccess = join(dist, ".htaccess");
if (!existsSync(htaccess) || !lstatSync(htaccess).isFile()) {
  fail("dist/.htaccess is required for Hostinger 301s (old GSC 404 URLs)");
}

const sitemapIndexPath = join(dist, "sitemap-index.xml");
if (!existsSync(sitemapIndexPath) || !lstatSync(sitemapIndexPath).isFile()) {
  fail("dist/sitemap-index.xml missing (Astro sitemap index)");
}
const sitemapIndex = readFileSync(sitemapIndexPath, "utf8");
if (!sitemapIndex.includes("sitemap-0.xml")) {
  fail("sitemap-index.xml must reference sitemap-0.xml");
}

const robots = readFileSync(join(dist, "robots.txt"), "utf8");
if (!robots.includes("Sitemap: https://latestmortgagerates.ca/sitemap-index.xml")) {
  fail("robots.txt must point at sitemap-index.xml");
}

const sitemapPath = join(dist, "sitemap.xml");
if (!existsSync(sitemapPath) || !lstatSync(sitemapPath).isFile()) {
  fail("dist/sitemap.xml missing (copy sitemap-0.xml after Astro sitemap build)");
}

const sitemap = readFileSync(sitemapPath, "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length < 50) {
  fail(`sitemap.xml only has ${locs.length} URLs`);
}

const required = [
  "https://latestmortgagerates.ca/",
  "https://latestmortgagerates.ca/about/",
  "https://latestmortgagerates.ca/contact/",
  "https://latestmortgagerates.ca/author/andrew/",
  "https://latestmortgagerates.ca/guides/",
  "https://latestmortgagerates.ca/blog/best-5-year-fixed-rates-week-48-2026/",
  "https://latestmortgagerates.ca/disclaimer/",
  "https://latestmortgagerates.ca/privacy/",
  "https://latestmortgagerates.ca/terms/",
  "https://latestmortgagerates.ca/glossary/",
  "https://latestmortgagerates.ca/editorial-policy/",
  "https://latestmortgagerates.ca/llms.txt",
  "https://latestmortgagerates.ca/cities/",
  ...INDEXED_CITY_SLUGS.map((slug) => `https://latestmortgagerates.ca/cities/${slug}/`),
];
for (const url of required) {
  if (!locs.includes(url)) fail(`sitemap missing ${url}`);
}
if (!locs.includes("https://latestmortgagerates.ca/mortgage-rate-history/")) {
  fail("sitemap missing /mortgage-rate-history/");
}
if (locs.some((loc) => loc.includes("/embed/"))) {
  fail("sitemap must not include the rate-history embed");
}

const historyCsv = assertFile("data/mortgage-rate-history.csv");
const historyBody = readFileSync(historyCsv, "utf8");
if (!historyBody.startsWith("week_start,lowest_5y_fixed_insured_under_20_down,")) {
  fail("mortgage-rate-history.csv is missing the weekly header");
}
if (!historyBody.includes("big_five_median_5y_fixed_posted,big_bank_prime,source_note")) {
  fail("mortgage-rate-history.csv is missing series columns");
}
if (!historyBody.split("\n")[0].endsWith(",source_note,reported_median_5y_fixed,reported_n_5y_fixed,reported_median_5y_variable,reported_n_5y_variable")) {
  fail("mortgage-rate-history.csv is missing the borrower-reported columns");
}
const historyRows = historyBody.trim().split("\n");
if (historyRows.length < 2) fail("mortgage-rate-history.csv has no data rows");
for (const loc of locs) {
  if (!loc.startsWith("https://latestmortgagerates.ca")) {
    fail(`sitemap URL is not canonical host: ${loc}`);
  }
  const path = loc.slice("https://latestmortgagerates.ca".length);
  // HTML routes use a trailing slash. A file URL such as /llms.txt does not.
  const extensionUrl = /\.[a-z0-9]+$/i.test(path);
  if (!loc.endsWith("/") && !extensionUrl) {
    fail(`sitemap URL must use trailing slash: ${loc}`);
  }
  if (!isIndexablePath(path)) {
    fail(`sitemap must not include noindex/utility URL: ${loc}`);
  }
}

console.log(`verify-static-api: ok (flat *.json + version file + rates/ dir + sitemap ${locs.length} URLs)`);
