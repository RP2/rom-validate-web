// Platform landing page content. Derived from the runtime platform constants in
// src/utils/platforms.ts so the pages, /llms.txt, and /platforms.json stay in sync.

import { EXTENSION_MAP, PLATFORMS } from "../utils/platforms";

export interface PlatformPage {
  slug: string;
  name: string;
  extensions: string[];
  database: "No-Intro" | "Redump";
  dat: string;
  summary: string;
  metaDescription: string;
  notes: string[];
}

interface PlatformContent {
  summary: string;
  metaDescription: string;
  notes: string[];
}

const CONTENT: Record<string, PlatformContent> = {
  "Game Boy Advance": {
    summary:
      "Game Boy Advance cartridges carry a ROM image plus a small header that identifies the game code and save type. No-Intro entries record the exact size and hashes, so two working copies can still differ in a few bytes.",
    metaDescription:
      "Check Game Boy Advance .gba files against the No-Intro DAT. CRC32, MD5, and SHA-1 validation in your browser, no upload.",
    notes: [
      "Extension: .gba files are matched against the No-Intro Game Boy Advance DAT.",
      "GBA dumps may include padding or differ by ROM size. Trimmed files change the hash and will not match.",
      "RomVerify hashes the file as stored. It does not strip or add padding.",
    ],
  },
  "Game Boy": {
    summary:
      "Original Game Boy cartridges vary by board revision and header contents. The No-Intro Game Boy DAT lists each release with its size and hashes, so a mismatch usually means a different revision or a bad read.",
    metaDescription:
      "Validate Game Boy .gb files with No-Intro hashes in the browser. Free ROM checker for CRC32, MD5, and SHA-1.",
    notes: [
      "Extension: .gb files load the No-Intro Game Boy DAT.",
      "Early Game Boy releases have multiple revisions. Each revision is a separate DAT entry.",
      "A failed hash with a matching size means the file differs from the reference dump.",
    ],
  },
  "Game Boy Color": {
    summary:
      "Game Boy Color releases run in color mode and many also work in original Game Boy mode. No-Intro tracks each revision separately with its own size and hashes.",
    metaDescription:
      "Check Game Boy Color .gbc ROMs against No-Intro DAT hashes. Browser-only validation, files stay on your device.",
    notes: [
      "Extension: .gbc files load the No-Intro Game Boy Color DAT.",
      "Color-only and dual-mode releases appear as separate entries.",
      "Check the file name when the hashes match. RomVerify offers a renamed download for matching files.",
    ],
  },
  "Nintendo DS": {
    summary:
      "Nintendo DS dumps can be encrypted or decrypted, and trimmed files are common. RomVerify checks .nds files against the regular No-Intro DAT and a bundled encrypted DAT so both forms validate.",
    metaDescription:
      "Validate Nintendo DS .nds ROMs against No-Intro and the bundled encrypted DAT. CRC32, MD5, and SHA-1 checks in browser.",
    notes: [
      "Extension: .nds files can match the Nintendo DS, Download Play, or DSi DATs.",
      "Hosted .nds files are often encrypted. RomVerify bundles an encrypted DAT from No-Intro because the Libretro mirror does not publish it.",
      "Trimmed or scrubbed dumps change the size and hashes. They are reported as unknown.",
    ],
  },
  "Nintendo DS Download Play": {
    summary:
      "Download Play images are the small single-cart demos and downloads sent from one Nintendo DS to another. No-Intro maintains a separate DAT for these files.",
    metaDescription:
      "Check Nintendo DS Download Play .nds files against the dedicated No-Intro DAT. Private browser-based ROM validation.",
    notes: [
      "Extension: .nds files also map to Nintendo DS and Nintendo DSi. RomVerify loads the matching DATs together.",
      "Download Play entries are small and separate from full retail releases.",
      "Select the platform manually when automatic detection picks Nintendo DS.",
    ],
  },
  "Nintendo DSi": {
    summary:
      "The Nintendo DSi line has its own releases and enhancements. No-Intro tracks these in a dedicated DSi DAT, separate from the main Nintendo DS list.",
    metaDescription:
      "Validate Nintendo DSi .nds files against the No-Intro DSi DAT with MD5, SHA-1, and CRC32 hashes. No upload.",
    notes: [
      "Extension: .nds files load the Nintendo DSi DAT along with the other DS DATs.",
      "The DSi DAT is separate from the Nintendo DS and Download Play DATs.",
      "DSi-enhanced retail games may sit in the main Nintendo DS DAT instead.",
    ],
  },
  "Nintendo 3DS": {
    summary:
      "Nintendo 3DS cartridge images use the .3ds extension. No-Intro lists 3DS releases with exact sizes and hashes in the No-Intro Nintendo 3DS DAT.",
    metaDescription:
      "Check Nintendo 3DS .3ds cartridge images against the No-Intro DAT. Browser-only hash validation with CRC32, MD5, SHA-1.",
    notes: [
      "Extension: .3ds files load the No-Intro Nintendo 3DS DAT.",
      "RomVerify compares the .3ds cartridge image as stored. Installable .cia packages are not mapped to a platform.",
      "Encrypted and decrypted images rarely share the same hash. A mismatch can mean a different form of the same game.",
    ],
  },
  "Nintendo 64": {
    summary:
      "Nintendo 64 dumps exist in big-endian .z64 form and byte-swapped .v64 or .n64 form. The No-Intro Nintendo 64 DAT describes the big-endian image, and RomVerify hashes the file exactly as stored.",
    metaDescription:
      "Validate Nintendo 64 .n64 and .z64 ROMs against No-Intro DAT hashes. CRC32, MD5, and SHA-1 checks in your browser.",
    notes: [
      "Extensions: .n64 and .z64 both map to Nintendo 64.",
      "Byte-swapped dumps have different hashes. RomVerify does not byteswap files.",
      "The .v64 extension is not mapped. Rename or convert the dump before checking it.",
    ],
  },
  "Super Nintendo": {
    summary:
      "Super Nintendo images appear as .sfc or .smc files. Many .smc dumps carry a 512-byte copier header that changes the size and every hash, while No-Intro records describe clean images.",
    metaDescription:
      "Check SNES .smc and .sfc ROMs against the No-Intro Super Nintendo DAT. Free, private, in-browser hash validation.",
    notes: [
      "Extensions: .smc and .sfc files load the No-Intro Super Nintendo Entertainment System DAT.",
      "RomVerify does not strip copier headers. A 512-byte headered file will not match a clean DAT entry.",
      "Special chip games are listed under their own names in the DAT.",
    ],
  },
  "Nintendo Entertainment System": {
    summary:
      "NES dumps include an iNES or NES 2.0 header that describes the mapper and mirroring. No-Intro entries cover the header bytes too, so a different header changes the hash.",
    metaDescription:
      "Validate NES .nes ROMs against the No-Intro DAT. Check CRC32, MD5, and SHA-1 hashes privately in your browser.",
    notes: [
      "Extension: .nes files load the No-Intro Nintendo Entertainment System DAT.",
      "An iNES header and an NES 2.0 header for the same game produce different hashes.",
      "Headerless dumps do not match No-Intro entries.",
    ],
  },
  PlayStation: {
    summary:
      "PlayStation discs are dumped as .bin tracks with a .cue sheet. Redump records each track as a separate entry, so drop the .bin files and skip the .cue sheets.",
    metaDescription:
      "Check PlayStation .bin disc images against the Redump DAT. Validate CRC32, MD5, and SHA-1 hashes locally in the browser.",
    notes: [
      "Extensions: .bin files map to PlayStation, PlayStation 2, and Dreamcast. .cue files are skipped.",
      "A multi-track disc produces several .bin files. Validate each track against its Redump entry.",
      "The .cue sheet only describes track layout. RomVerify ignores it.",
    ],
  },
  "PlayStation 2": {
    summary:
      "PlayStation 2 games are DVD-ROM images, usually stored as .iso. Redump lists each disc with its exact size and hashes, including dual-layer discs.",
    metaDescription:
      "Validate PlayStation 2 .iso and .bin images against the Redump DAT with CRC32, MD5, and SHA-1. Files never upload.",
    notes: [
      "Extensions: .iso maps to PlayStation 2, Wii, PSP, and GameCube. RomVerify reads the disc header to pick the platform.",
      "CD-based PlayStation 2 titles use .bin and .cue files like PlayStation discs.",
      "Dual-layer DVD images are large. Validation runs in Web Workers and stays on your device.",
    ],
  },
  PSP: {
    summary:
      "PSP games are UMD images, usually .iso. No-Intro publishes the PSP DAT, and RomVerify checks the image as stored. Compressed .cso and .pbp files are wrappers around the image and rarely match.",
    metaDescription:
      "Check PSP .iso files against the No-Intro PSP DAT. Browser-only CRC32, MD5, and SHA-1 validation with no uploads.",
    notes: [
      "Extensions: .iso, .cso, and .pbp map to PSP.",
      "No-Intro publishes the PSP DAT. RomVerify reads the PSP_GAME header to confirm .iso detection.",
      "Compressed .cso and .pbp files usually will not match the raw image entry.",
    ],
  },
  GameCube: {
    summary:
      "GameCube disc images use the .iso or .gcm extension. Redump DAT entries describe the full disc image. Compressed .ciso files are containers and usually do not match.",
    metaDescription:
      "Validate GameCube .iso and .gcm images against the Redump DAT. CRC32, MD5, and SHA-1 checks in your browser, no upload.",
    notes: [
      "Extensions: .iso, .gcm, and .ciso map to GameCube.",
      "RomVerify detects GameCube discs by the magic number in the disc header.",
      "Compressed .ciso files change the bytes and usually will not match the raw entry.",
    ],
  },
  Wii: {
    summary:
      "Wii disc images are large DVDs, usually stored as .iso. Redump lists each disc with size and hashes. The .wbfs container strips padding and almost never matches the raw image entry.",
    metaDescription:
      "Check Wii .iso images against the Redump DAT with CRC32, MD5, and SHA-1 hashes. Private in-browser ROM validation.",
    notes: [
      "Extensions: .iso and .wbfs map to Wii.",
      "The .wbfs format is a sparse container. RomVerify checks it as stored, so it usually will not match.",
      "Wii images are large. Use a desktop browser for the fastest hashing.",
    ],
  },
  "Sega Genesis": {
    summary:
      "Sega Genesis images use .md or .gen extensions, with .smd as an older interleaved format. The No-Intro Mega Drive / Genesis DAT describes flat images, and RomVerify hashes files without deinterleaving.",
    metaDescription:
      "Validate Sega Genesis .md and .gen ROMs against the No-Intro DAT. Browser-only CRC32, MD5, and SHA-1 validation.",
    notes: [
      "Extensions: .md, .gen, and .smd map to Sega Genesis.",
      "The .smd format is interleaved. RomVerify does not deinterleave files, so .smd dumps usually will not match.",
      "Mega Drive and Genesis releases share one No-Intro DAT.",
    ],
  },
  Dreamcast: {
    summary:
      "Dreamcast discs are dumped as track files. Redump records raw track entries, so .bin files can match. The .cdi and .gdi container formats usually do not match raw track entries.",
    metaDescription:
      "Check Dreamcast .bin disc images against the Redump DAT. CRC32, MD5, and SHA-1 validation in your browser, no uploads.",
    notes: [
      "Extensions: .bin, .cue, .cdi, and .gdi map to Dreamcast. .cue files are skipped.",
      "Redump entries describe raw tracks. .cdi and .gdi images describe disc layouts and usually will not match.",
      "Drop the .bin files, not the .cue sheet.",
    ],
  },
};

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function extractDatabase(datPath: string): "No-Intro" | "Redump" {
  if (datPath.includes("no-intro")) return "No-Intro";
  if (datPath.includes("redump")) return "Redump";
  throw new Error(`Unknown DAT database for path: ${datPath}`);
}

function buildPlatformPages(): PlatformPage[] {
  const extensionsByPlatform = new Map<string, string[]>();

  for (const [extension, platformValue] of Object.entries(EXTENSION_MAP)) {
    const platforms = Array.isArray(platformValue)
      ? platformValue
      : [platformValue];
    for (const platform of platforms) {
      const list = extensionsByPlatform.get(platform) ?? [];
      if (!list.includes(extension)) list.push(extension);
      extensionsByPlatform.set(platform, list);
    }
  }

  return Object.entries(PLATFORMS)
    .map(([name, datPath]) => {
      const content = CONTENT[name];
      if (!content) {
        throw new Error(`Missing landing page content for platform: ${name}`);
      }
      return {
        slug: toSlug(name),
        name,
        extensions: extensionsByPlatform.get(name) ?? [],
        database: extractDatabase(datPath),
        dat: datPath.split("/").pop() ?? datPath,
        summary: content.summary,
        metaDescription: content.metaDescription,
        notes: content.notes,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const PLATFORM_PAGES: PlatformPage[] = buildPlatformPages();

export function platformPath(slug: string): string {
  return `/platforms/${slug}/`;
}
