import assert from "node:assert/strict";
import { test } from "node:test";
import { PAGE_VIDEOS, compareVideo, type PageVideoEntry } from "../content/pageVideos";

const entries = Object.values<PageVideoEntry>(PAGE_VIDEOS);

test("each page video has a valid id, a unique path and a unique video", () => {
  assert.equal(new Set(entries.map((v) => v.videoId)).size, entries.length);
  assert.equal(new Set(entries.map((v) => v.path)).size, entries.length);
  for (const v of entries) {
    assert.match(v.videoId, /^[A-Za-z0-9_-]{11}$/);
    assert.match(v.path, /^\/[a-z0-9\-/]+\/$/);
    assert.ok(!Number.isNaN(Date.parse(v.uploadDate)));
    assert.ok(v.name && v.heading && v.caption);
  }
});

test("copy uses the approved insured labels and no affiliate or AI wording", () => {
  for (const v of entries) {
    const text = [v.heading, v.caption, v.description ?? ""].join(" ");
    assert.doesNotMatch(text, /\$29|affiliate|AI-generated|image credit/i);
    assert.doesNotMatch(text, /(?<!Un)\bInsured\b(?! \(<20% down\))/);
    assert.doesNotMatch(text, /\bUninsured\b(?! \(20%\+ down\))/);
  }
});

test("compareVideo only returns a video for its own comparison page", () => {
  assert.equal(compareVideo("fixed-vs-variable")?.videoId, PAGE_VIDEOS.fixedVsVariable.videoId);
  assert.equal(compareVideo("insured-vs-uninsured")?.videoId, PAGE_VIDEOS.insuredVsUninsured.videoId);
  assert.equal(compareVideo("not-a-page"), undefined);
});
