#!/usr/bin/env tsx

// Test script to verify guide content and metadata
// Run with: npx tsx tests/test-seo-guides.mts

import { GUIDES, guidePath } from "../src/data/guides.js";

console.log("🔍 Testing ROM validation guides\n");

const expectedGuides = [
  ["what-is-a-good-dump", "What is a good dump?"],
  ["rom-hashes-explained", "CRC32, MD5, and SHA-1 for ROMs"],
  ["no-intro-vs-redump", "No-Intro vs Redump DAT files"],
  ["invalid-vs-unknown-roms", "Invalid vs unknown ROMs: what they mean"],
] as const;

const failures: string[] = [];

function check(condition: boolean, message: string): void {
  if (!condition) failures.push(message);
}

check(
  GUIDES.length === expectedGuides.length,
  `Expected ${expectedGuides.length} guides, found ${GUIDES.length}`,
);
check(
  GUIDES.every((guide, index) => guide.slug === expectedGuides[index]?.[0]),
  `Expected slug order: ${expectedGuides.map(([slug]) => slug).join(", ")}`,
);
check(
  new Set(GUIDES.map((guide) => guide.slug)).size === GUIDES.length,
  "Guide slugs must be unique",
);

const slugs = new Set(GUIDES.map((guide) => guide.slug));

for (const guide of GUIDES) {
  const label = guide.slug || "<missing slug>";
  check(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(guide.slug),
    `${label}: slug must be valid kebab-case`,
  );

  const expectedTitle = expectedGuides.find(
    ([slug]) => slug === guide.slug,
  )?.[1];
  if (expectedTitle) {
    check(guide.title === expectedTitle, `${label}: incorrect H1 title`);
  }
  check(
    guide.metaTitle.endsWith(" | RomVerify"),
    `${label}: metaTitle must end with " | RomVerify"`,
  );
  check(
    guide.description.trim().length > 0,
    `${label}: description must not be empty`,
  );
  check(
    guide.description.length <= 155,
    `${label}: description is ${guide.description.length} characters (maximum 155)`,
  );
  check(guide.summary.trim().length > 0, `${label}: summary must not be empty`);
  check(
    guide.sections.length >= 4,
    `${label}: expected at least 4 sections, found ${guide.sections.length}`,
  );

  const headings = new Set<string>();
  guide.sections.forEach((section, sectionIndex) => {
    const sectionLabel = `${label} section ${sectionIndex + 1}`;
    const heading = section.heading.trim();
    check(heading.length > 0, `${sectionLabel}: heading must not be empty`);
    check(
      !headings.has(heading.toLowerCase()),
      `${sectionLabel}: duplicate section heading "${section.heading}"`,
    );
    headings.add(heading.toLowerCase());

    const hasParagraphs = Boolean(section.paragraphs?.length);
    const hasBullets = Boolean(section.bullets?.length);
    const hasTable = Boolean(section.table?.rows.length);
    check(
      hasParagraphs || hasBullets || hasTable,
      `${sectionLabel}: needs paragraphs, bullets, or a table`,
    );

    for (const paragraph of section.paragraphs ?? []) {
      check(
        paragraph.trim().length > 0,
        `${sectionLabel}: paragraphs must not contain empty text`,
      );
    }
    for (const bullet of section.bullets ?? []) {
      check(
        bullet.trim().length > 0,
        `${sectionLabel}: bullets must not contain empty text`,
      );
    }

    if (section.table) {
      const { headers, rows } = section.table;
      check(headers.length > 0, `${sectionLabel}: table needs headers`);
      check(
        headers.every((header) => header.trim().length > 0),
        `${sectionLabel}: table headers must not be empty`,
      );
      rows.forEach((row, rowIndex) => {
        check(
          row.length === headers.length,
          `${sectionLabel}: row ${rowIndex + 1} has ${row.length} cells; expected ${headers.length}`,
        );
        check(
          row.every((cell) => cell.trim().length > 0),
          `${sectionLabel}: row ${rowIndex + 1} contains an empty cell`,
        );
      });
    }
  });

  for (const relatedSlug of guide.related ?? []) {
    check(
      slugs.has(relatedSlug),
      `${label}: unknown related slug ${relatedSlug}`,
    );
  }

  console.log(
    `✅ ${label.padEnd(24)} ${guide.sections.length} sections, ${guide.description.length}-character description`,
  );
}

check(
  guidePath("what-is-a-good-dump") === "/guides/what-is-a-good-dump/",
  "guidePath must return a trailing-slash guide URL",
);

if (failures.length > 0) {
  console.error("\n❌ Guide test failures:");
  failures.forEach((failure) => console.error(`  - ${failure}`));
  process.exit(1);
}

console.log("\n🎉 All guide tests passed!");
