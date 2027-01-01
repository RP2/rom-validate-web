import type { APIRoute } from "astro";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/consts";
import { GUIDES, guidePath } from "@/data/guides";
import { PLATFORM_PAGES, platformPath } from "@/data/platform-pages";
import { absoluteUrl } from "@/utils/seo";

const getLlmsTxt = () => `\
# ${SITE_NAME}

> ${SITE_TAGLINE}. ${SITE_DESCRIPTION}

RomVerify checks ROM and disc image files against No-Intro and Redump DAT files. All hashing and validation run in the browser with Web Workers. Files never leave the device. No account, no analytics, no upload.

## Key facts

- Hashes: CRC32, MD5, and SHA-1. A match on any hash published in the DAT identifies the release.
- Databases: No-Intro for cartridges and handhelds, Redump for optical discs. DATs load from the Libretro database mirror and cache for 24 hours.
- Results: valid, renamed, invalid, unknown, processing error.
- Limits: no repair, no in-place rename, no archive support, no CHD or RVZ support, no byteswapping or header stripping. \`.cue\` files are skipped.
- Privacy: client-side only. No files or file hashes are sent to a server.

## Pages

- [ROM hash checker](${absoluteUrl("/")}): upload or drop ROM files and validate them in the browser.
- [How ROM validation works](${absoluteUrl("/about/")}): hashes, DAT files, results, supported formats, and limits.
- [Supported platforms](${absoluteUrl("/platforms/")}): systems, extensions, and DAT sources.
- [Guides](${absoluteUrl("/guides/")}): good dumps, hashes, No-Intro vs Redump, invalid vs unknown files.
- [Privacy policy](${absoluteUrl("/privacy/")}): data handling.
- [Legal notice](${absoluteUrl("/legal/")}): affiliation and acceptable use.

## Platforms

${PLATFORM_PAGES.map(
  (platform) =>
    `- [${platform.name}](${absoluteUrl(platformPath(platform.slug))}): ${platform.extensions.join(", ")}; ${platform.database}; DAT ${platform.dat}. ${platform.summary}`,
).join("\n")}

## Guides

${GUIDES.map(
  (guide) =>
    `- [${guide.title}](${absoluteUrl(guidePath(guide.slug))}): ${guide.description}`,
).join("\n")}

## Machine-readable

- [Platform data (JSON)](${absoluteUrl("/platforms.json")}): platform list, extensions, DAT sources, and site URLs.
- [Sitemap](${absoluteUrl("/sitemap-index.xml")}): all indexable pages.
`;

export const GET: APIRoute = () =>
  new Response(getLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
