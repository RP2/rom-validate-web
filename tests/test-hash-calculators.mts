#!/usr/bin/env tsx

// Tests for incremental hash calculators against known vectors and node:crypto
// Run with: npx tsx tests/test-hash-calculators.mts

import { createHash } from "node:crypto";
import {
  Crc32Calculator,
  Md5Calculator,
  Sha1Calculator,
} from "../src/utils/hashCalculators.ts";

let passed = 0;
let failed = 0;

function assert(condition: boolean, name: string) {
  if (condition) {
    console.log(`  ✅ ${name}`);
    passed++;
  } else {
    console.error(`  ❌ ${name}`);
    failed++;
  }
}

function hashAll(data: Uint8Array, chunkSize: number) {
  const md5 = new Md5Calculator();
  const sha1 = new Sha1Calculator();
  const crc32 = new Crc32Calculator();
  for (let i = 0; i < data.length; i += chunkSize) {
    const chunk = data.subarray(i, Math.min(i + chunkSize, data.length));
    md5.update(chunk);
    sha1.update(chunk);
    crc32.update(chunk);
  }
  return {
    md5: md5.finalize(),
    sha1: sha1.finalize(),
    crc32: crc32.finalize(),
  };
}

function refMd5(data: Uint8Array) {
  return createHash("md5").update(data).digest("hex");
}
function refSha1(data: Uint8Array) {
  return createHash("sha1").update(data).digest("hex");
}

function refCrc32(data: Uint8Array): string {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    c ^= data[i];
    for (let j = 0; j < 8; j++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return ((c ^ 0xffffffff) >>> 0).toString(16).toUpperCase().padStart(8, "0");
}

console.log("\n🔐 Hash Calculator Tests");

const enc = new TextEncoder();

// Known vectors
for (const input of ["", "a", "abc", "message digest", "123456789"]) {
  const data = enc.encode(input);
  const got = hashAll(data, 1024);
  assert(got.md5 === refMd5(data), `md5 "${input}" matches node:crypto`);
  assert(got.sha1 === refSha1(data), `sha1 "${input}" matches node:crypto`);
  assert(got.crc32 === refCrc32(data), `crc32 "${input}" matches reference`);
}

assert(
  hashAll(enc.encode("abc"), 1024).md5 === "900150983cd24fb0d6963f7d28e17f72",
  'md5("abc") equals RFC 1321 vector',
);
assert(
  hashAll(enc.encode("abc"), 1024).sha1 ===
    "a9993e364706816aba3e25717850c26c9cd0d89d",
  'sha1("abc") equals FIPS 180-4 vector',
);
assert(
  hashAll(enc.encode("123456789"), 1024).crc32 === "CBF43926",
  'crc32("123456789") equals standard check value',
);

// Block-boundary lengths and odd chunk sizes vs references
const sizes = [
  1, 3, 7, 8, 9, 15, 16, 55, 56, 57, 63, 64, 65, 119, 120, 121, 127, 128, 129,
  255, 256, 257, 1000, 4096, 4097,
];
const buf = new Uint8Array(4097);
for (let i = 0; i < buf.length; i++) buf[i] = (i * 31 + 7) & 0xff;

let allSizeOk = true;
for (const size of sizes) {
  const data = buf.subarray(0, size);
  for (const chunkSize of [1, 7, 64, 100, 1024, 4097]) {
    const got = hashAll(data, chunkSize);
    if (
      got.md5 !== refMd5(data) ||
      got.sha1 !== refSha1(data) ||
      got.crc32 !== refCrc32(data)
    ) {
      allSizeOk = false;
      console.error(`    mismatch at size=${size} chunk=${chunkSize}`, got, {
        md5: refMd5(data),
        sha1: refSha1(data),
        crc32: refCrc32(data),
      });
    }
  }
}
assert(allSizeOk, "all boundary sizes and chunk splits match references");

// Multi-megabyte streaming input
const big = new Uint8Array(3 * 1024 * 1024 + 333);
for (let i = 0; i < big.length; i++) big[i] = (i * 131 + 17) & 0xff;
const bigGot = hashAll(big, 65536);
assert(bigGot.md5 === refMd5(big), "3MB md5 matches node:crypto");
assert(bigGot.sha1 === refSha1(big), "3MB sha1 matches node:crypto");
assert(bigGot.crc32 === refCrc32(big), "3MB crc32 matches reference");

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
