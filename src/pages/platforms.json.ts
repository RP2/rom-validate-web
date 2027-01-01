import type { APIRoute } from "astro";
import { SITE_DESCRIPTION, SITE_NAME } from "@/consts";
import { GUIDES, guidePath } from "@/data/guides";
import { PLATFORM_PAGES, platformPath } from "@/data/platform-pages";
import { absoluteUrl } from "@/utils/seo";

const getPlatformsJson = () => ({
  name: SITE_NAME,
  url: absoluteUrl("/"),
  description: SITE_DESCRIPTION,
  clientSide: true,
  hashes: ["CRC32", "MD5", "SHA-1"],
  results: ["valid", "renamed", "invalid", "unknown", "processing_error"],
  pages: {
    home: absoluteUrl("/"),
    about: absoluteUrl("/about/"),
    platforms: absoluteUrl("/platforms/"),
    guides: absoluteUrl("/guides/"),
    llmsTxt: absoluteUrl("/llms.txt"),
    sitemap: absoluteUrl("/sitemap-index.xml"),
  },
  platforms: PLATFORM_PAGES.map((platform) => ({
    name: platform.name,
    slug: platform.slug,
    url: absoluteUrl(platformPath(platform.slug)),
    extensions: platform.extensions,
    database: platform.database,
    dat: platform.dat,
    summary: platform.summary,
  })),
  guides: GUIDES.map((guide) => ({
    slug: guide.slug,
    title: guide.title,
    url: absoluteUrl(guidePath(guide.slug)),
    description: guide.description,
  })),
});

export const GET: APIRoute = () =>
  new Response(JSON.stringify(getPlatformsJson(), null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
