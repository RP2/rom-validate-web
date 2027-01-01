// Guide content rendered by /guides/ pages and listed in /llms.txt and /platforms.json.
// Facts must match the app: see src/pages/about.astro and src/utils/romValidator.ts.

export interface GuideTable {
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  ordered?: boolean;
  table?: GuideTable;
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  summary: string;
  sections: GuideSection[];
  related?: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: "what-is-a-good-dump",
    title: "What Is a Good Dump?",
    metaTitle: "What Is a Good Dump? ROM Verification Guide | RomVerify",
    description:
      "A good dump matches a trusted ROM database entry in size and hash. Learn what that means and how to check a file in your browser.",
    summary:
      "A good dump is a ROM file that matches a trusted database entry exactly. The file size and published hash values match the reference copy.",
    sections: [
      {
        heading: "What a good dump is",
        paragraphs: [
          "A good dump is a byte-for-byte copy of a game ROM or disc image that matches an entry in a verification database. No-Intro calls these verified dumps for cartridge and handheld games. Redump uses the same idea for optical discs.",
          "A dump is a file copied from a game cartridge or disc. The copy is only useful for checking if it matches a known release. A match tells you the file is the same as the reference dump, not that every byte is legal to share.",
        ],
      },
      {
        heading: "How a dump is verified",
        paragraphs: [
          "Databases record three things for each release: the official name, the file size, and one or more hashes. A tool hashes your file and compares the result with the database.",
          "RomVerify calculates CRC32, MD5, and SHA-1 for every file. If any hash published in the DAT matches, the file is identified as that release. The file size is checked first because it is fast and rejects most mismatches.",
        ],
        bullets: [
          "Name: the official release name from the DAT.",
          "Size: the exact byte length of the reference file.",
          "Hashes: CRC32, MD5, and SHA-1 values for the reference file.",
        ],
      },
      {
        heading: "What makes a dump bad",
        paragraphs: [
          "A failed match usually points to one of a few common causes. The file itself still works in an emulator in many cases, but it is not the reference copy.",
        ],
        bullets: [
          "Bad dump: the cartridge or drive failed while reading, so bytes are wrong or missing.",
          "Different revision or region: the file is a valid dump of another release, such as a later revision or a different region.",
          "Header or wrapper differences: a copier header, container format, or compressed image changes the bytes.",
          "Trimmed or padded file: cutting padding or adding filler changes the size and hash.",
          "Hack, translation, or homebrew: these are modified games and usually have no DAT entry.",
        ],
      },
      {
        heading: "How to check a file with RomVerify",
        ordered: true,
        bullets: [
          "Open the RomVerify home page in a modern browser.",
          "Drop your ROM files on the page, or select them with the file picker.",
          "RomVerify detects the platform from the file extension and disc header. Pick a platform manually if detection misses.",
          "Read the result for each file: valid, renamed, invalid, unknown, or processing error.",
        ],
      },
      {
        heading: "What a match does not prove",
        bullets: [
          "It does not repair a damaged file or rebuild a bad dump.",
          "It does not identify a hack, translation, homebrew build, or unsupported format.",
          "It does not mean the file is safe to share. It is a copy of a game you own.",
          "It does not check the file name. A matching file can still have the wrong name, which RomVerify reports as renamed.",
        ],
      },
    ],
    related: ["rom-hashes-explained", "invalid-vs-unknown-roms"],
  },
  {
    slug: "rom-hashes-explained",
    title: "CRC32, MD5, and SHA-1 for ROMs",
    metaTitle: "CRC32, MD5, and SHA-1 for ROMs Explained | RomVerify",
    description:
      "CRC32, MD5, and SHA-1 are the hashes used in No-Intro and Redump DAT files. See what each one is and how ROM validation uses them.",
    summary:
      "ROM databases identify files with checksums. RomVerify calculates CRC32, MD5, and SHA-1 and compares all three with the DAT.",
    sections: [
      {
        heading: "What a ROM hash is",
        paragraphs: [
          "A hash is a short fingerprint calculated from every byte in a file. Any change to the file, even one byte, produces a different hash with overwhelming probability.",
          "Hashes let databases describe a file without storing it. A DAT entry lists the hash values, and validation hashes your file to see if it is the same.",
        ],
      },
      {
        heading: "The three hashes RomVerify calculates",
        paragraphs: [
          "Each hash has a different length and a different history. RomVerify calculates all three for every file so older and newer DAT entries can both be checked.",
        ],
        table: {
          headers: ["Hash", "Length", "Common use"],
          rows: [
            [
              "CRC32",
              "8 hex characters",
              "Fast checksums in No-Intro entries and patch tools",
            ],
            ["MD5", "32 hex characters", "Older DAT entries and patch notes"],
            [
              "SHA-1",
              "40 hex characters",
              "Current No-Intro and Redump records",
            ],
          ],
        },
      },
      {
        heading: "How DAT files use hashes",
        paragraphs: [
          "A DAT entry usually publishes one or more of the three hashes. Older entries may list only CRC32 or MD5. Current No-Intro and Redump records list SHA-1.",
          "A match on any published hash is enough to identify the release. RomVerify reports the file as valid when the name also matches, or renamed when only the hashes match.",
        ],
      },
      {
        heading: "Why SHA-1 still appears in DAT files",
        paragraphs: [
          "SHA-1 is no longer recommended for digital signatures, but it is still fine as a file fingerprint for verification. Existing databases already publish SHA-1 values, and changing the format would break every tool that reads DAT files.",
          "CRC32 and MD5 are weaker and easier to collide on purpose. For ROM validation they are still useful because they appear in existing DAT entries and patch tools. Matching all three reduces the chance of a false match to near zero.",
        ],
      },
      {
        heading: "Hashes are not encryption",
        paragraphs: [
          "A hash cannot be reversed back into the file. Hashing is also not a security scan: a matching hash only proves the file equals the reference copy in the database.",
          "RomVerify calculates hashes in your browser with Web Workers. The file and its hashes never leave your device.",
        ],
      },
    ],
    related: ["what-is-a-good-dump", "no-intro-vs-redump"],
  },
  {
    slug: "no-intro-vs-redump",
    title: "No-Intro vs Redump DAT Files",
    metaTitle: "No-Intro vs Redump DAT Files Explained | RomVerify",
    description:
      "No-Intro covers cartridge and handheld ROMs. Redump covers optical discs. See how the two DAT databases differ and which one applies.",
    summary:
      "No-Intro and Redump are volunteer databases that publish DAT files for ROM verification. No-Intro covers cartridges and handhelds. Redump covers optical discs.",
    sections: [
      {
        heading: "Two databases, two kinds of game files",
        paragraphs: [
          "No-Intro is a community project that documents cartridge and handheld games. Its DAT files list each release with its official name, size, and hashes.",
          "Redump documents optical discs, including PlayStation, GameCube, Wii, and Dreamcast discs. Its DAT files describe disc images and tracks with the same fields.",
          "The two databases do not overlap. A system appears in one or the other, so a file is checked against one database only.",
        ],
      },
      {
        heading: "What a DAT file contains",
        paragraphs: [
          "A DAT file is a text file in Logiqx XML or clrmamepro format. Each entry lists a game name and one or more ROM records with a size and hashes.",
          "RomVerify parses both formats. It matches files by size first, then compares the CRC32, MD5, and SHA-1 values listed in the entry.",
        ],
      },
      {
        heading: "Which database covers which system",
        paragraphs: [
          "RomVerify uses these sources for its platforms. The exact DAT file name for each system appears on its platform page.",
        ],
        table: {
          headers: ["Database", "Systems"],
          rows: [
            [
              "No-Intro",
              "NES, SNES, Nintendo 64, Game Boy, Game Boy Color, Game Boy Advance, Nintendo DS, Nintendo DS Download Play, Nintendo DSi, Nintendo 3DS, PSP, Sega Genesis",
            ],
            ["Redump", "PlayStation, PlayStation 2, GameCube, Wii, Dreamcast"],
          ],
        },
      },
      {
        heading: "How RomVerify loads DAT files",
        paragraphs: [
          "RomVerify downloads the DAT for a platform from Libretro's database mirror, with a CDN fallback. It caches each DAT in IndexedDB for 24 hours and keeps the last cached copy if a refresh fails.",
          "Nintendo DS is a special case. RomVerify bundles an encrypted DAT from No-Intro because the Libretro mirror does not publish it, and checks files against both the regular and encrypted DAT.",
        ],
      },
      {
        heading: "Picking the right database",
        paragraphs: [
          "You rarely pick a database by hand. Drop a file and RomVerify detects the platform from its extension, and from the disc header for ISO images. You can override the platform in the upload area when detection is ambiguous.",
          "A .bin file could be a PlayStation, PlayStation 2, or Dreamcast track. A .cue file is skipped because it only describes tracks, so validate the .bin or disc image instead.",
        ],
      },
    ],
    related: ["what-is-a-good-dump", "invalid-vs-unknown-roms"],
  },
  {
    slug: "invalid-vs-unknown-roms",
    title: "Invalid vs Unknown ROMs: What They Mean",
    metaTitle: "Invalid vs Unknown ROMs: What They Mean | RomVerify",
    description:
      "Invalid means the size matches a DAT entry but the hashes differ. Unknown means no match exists. See what each result means and what to try.",
    summary:
      "RomVerify reports two different mismatch results. Invalid means the file size matched a DAT entry but the hashes did not. Unknown means no entry matched at all.",
    sections: [
      {
        heading: "The difference in one sentence",
        paragraphs: [
          "Invalid points at a specific release whose records are close to your file. Unknown means the loaded DAT has no matching size or hash at all.",
          "The distinction is useful for diagnosis. Invalid often means a different revision or a damaged file. Unknown often means a hack, homebrew, or a format the DAT does not describe.",
        ],
      },
      {
        heading: "What invalid means",
        paragraphs: [
          "The file size matches at least one entry in the DAT, but none of the listed hashes match. Something about the file differs from the reference dump for that entry.",
        ],
        bullets: [
          "A different revision or region of the same game.",
          "A bad dump where some bytes were read incorrectly.",
          "A modified ROM, such as a translation patch or hack that kept the same size.",
          "A copier header, padding, or wrapper that kept the same file size.",
        ],
      },
      {
        heading: "What unknown means",
        paragraphs: [
          "No entry in the loaded DAT has the same size or any matching hash. RomVerify cannot place the file.",
        ],
        bullets: [
          "ROM hacks, fan translations, and homebrew builds with no DAT entry.",
          "A compressed or container format such as .cso, .wbfs, .ciso, .cdi, .gdi, or .pbp.",
          "A trimmed or padded file whose size does not appear in the DAT.",
          "The wrong platform selected, so the wrong DAT is loaded.",
          "An unsupported system or a file format that is not a ROM image.",
        ],
      },
      {
        heading: "What to try next",
        ordered: true,
        bullets: [
          "Check the selected platform. Override it manually if automatic detection picked the wrong system.",
          "Confirm the file is a raw image, not a compressed container or archive.",
          "Validate the .bin or disc image instead of the .cue file.",
          "Compare the file name with the DAT name. A size match with a different name is reported as renamed, not invalid.",
          "If the file is a hack or translation, an unknown result is expected. No DAT tracks those.",
        ],
      },
      {
        heading: "What RomVerify cannot do",
        bullets: [
          "It does not repair or rebuild damaged files.",
          "It does not open ZIP, 7z, or RAR archives.",
          "It does not read CHD or RVZ images.",
          "It does not rename files in place. It downloads a copy with the official name.",
          "It does not byteswap dumps, strip copier headers, or decompress containers.",
        ],
      },
    ],
    related: ["what-is-a-good-dump", "no-intro-vs-redump"],
  },
];

export function guidePath(slug: string): string {
  return `/guides/${slug}/`;
}
