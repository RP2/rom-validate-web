#!/usr/bin/env tsx

// Test script for per-platform landing page data.
// Run with: npx tsx tests/test-seo-platforms.mts

import { PLATFORM_PAGES, platformPath } from "../src/data/platform-pages.js";
import { EXTENSION_MAP, PLATFORMS } from "../src/utils/platforms.js";

console.log("🔍 Testing platform landing page data\n");

const failures: string[] = [];

function check(condition: boolean, message: string): void {
  if (!condition) failures.push(message);
}

const platformNames = Object.keys(PLATFORMS);

check(
  PLATFORM_PAGES.length === platformNames.length,
  `Expected ${platformNames.length} platform pages, found ${PLATFORM_PAGES.length}`,
);

const slugs = new Set<string>();
const summaries = new Set<string>();
const notes = new Set<string>();

for (const platformName of platformNames) {
  const matches = PLATFORM_PAGES.filter((page) => page.name === platformName);
  check(
    matches.length === 1,
    `Expected exactly one page for ${platformName}, found ${matches.length}`,
  );
}

for (const page of PLATFORM_PAGES) {
  const label = page.slug || page.name || "<missing>";
  check(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(page.slug),
    `${label}: slug must be kebab-case`,
  );
  check(!slugs.has(page.slug), `${label}: duplicate slug`);
  slugs.add(page.slug);

  check(page.extensions.length > 0, `${label}: needs at least one extension`);
  for (const extension of page.extensions) {
    const mapped = EXTENSION_MAP[extension];
    const targets = Array.isArray(mapped) ? mapped : [mapped];
    check(
      targets.includes(page.name),
      `${label}: extension ${extension} does not map back to ${page.name}`,
    );
  }

  check(page.summary.trim().length > 0, `${label}: summary must not be empty`);
  check(!summaries.has(page.summary), `${label}: duplicate summary`);
  summaries.add(page.summary);

  check(page.notes.length >= 2, `${label}: expected at least 2 notes`);
  for (const note of page.notes) {
    check(note.trim().length > 0, `${label}: empty note`);
    check(!notes.has(note), `${label}: duplicate note "${note}"`);
    notes.add(note);
  }

  const datPath = PLATFORMS[page.name] ?? "";
  const expectedDatabase = datPath.includes("redump") ? "Redump" : "No-Intro";
  check(
    page.database === expectedDatabase,
    `${label}: database ${page.database}, expected ${expectedDatabase}`,
  );
  check(
    !page.dat.includes("/") && page.dat.endsWith(".dat"),
    `${label}: DAT name must be a bare .dat file name`,
  );
  check(
    page.metaDescription.length > 0 && page.metaDescription.length <= 155,
    `${label}: meta description is ${page.metaDescription.length} characters (maximum 155)`,
  );

  console.log(
    `✅ ${page.slug.padEnd(30)} ${page.database.padEnd(8)} ${page.extensions.join(", ")}`,
  );
}

check(
  platformPath("nintendo-ds") === "/platforms/nintendo-ds/",
  "platformPath must return a trailing-slash platform URL",
);

if (failures.length > 0) {
  console.error("\n❌ Platform test failures:");
  failures.forEach((failure) => console.error(`  - ${failure}`));
  process.exit(1);
}

console.log("\n🎉 All platform page tests passed!");
