#!/usr/bin/env tsx

// Test script for sitemap/schema revision dates.
// Run with: npx tsx tests/test-seo-dates.mts

import { lastModifiedForPath, PAGE_UPDATED } from "../src/data/page-dates.js";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

let failures = 0;

function check(condition: boolean, message: string) {
  if (condition) {
    console.log(`✅ ${message}`);
  } else {
    console.error(`❌ ${message}`);
    failures++;
  }
}

console.log("🔍 Testing page revision dates\n");

for (const [key, value] of Object.entries(PAGE_UPDATED)) {
  check(ISO_DATE.test(value), `${key} date is ISO (${value})`);
  check(
    !Number.isNaN(Date.parse(`${value}T00:00:00Z`)),
    `${key} date parses (${value})`,
  );
}

const cases: Array<[string, string | undefined]> = [
  ["/", PAGE_UPDATED.home],
  ["/about/", PAGE_UPDATED.about],
  ["/privacy/", PAGE_UPDATED.privacy],
  ["/legal/", PAGE_UPDATED.legal],
  ["/platforms/", PAGE_UPDATED.platforms],
  ["/platforms/nintendo-ds/", PAGE_UPDATED.platforms],
  ["/guides/", PAGE_UPDATED.guides],
  ["/guides/what-is-a-good-dump/", PAGE_UPDATED.guides],
  ["/404/", undefined],
  ["/unknown/path/", undefined],
];

for (const [path, expected] of cases) {
  const actual = lastModifiedForPath(path);
  check(
    actual === expected,
    `lastModifiedForPath(${path}) = ${String(actual)}`,
  );
}

if (failures > 0) {
  console.error(`\n❌ ${failures} date checks failed`);
  process.exit(1);
}

console.log("\n🎉 All page date tests passed!");
