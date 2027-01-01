import type { APIRoute } from "astro";

// AI search and answer crawlers are allowed on purpose so the site stays
// eligible for citations and agent retrieval. Only the DAT data directory is
// excluded, since it adds no search value and is served to the app.
const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
];

const getRobotsTxt = (sitemapURL: URL) => `\
User-agent: *
Allow: /
Disallow: /dats/

# AI search and answer agents
${AI_AGENTS.map((agent) => `User-agent: ${agent}`).join("\n")}
Allow: /
Disallow: /dats/

Sitemap: ${sitemapURL.href}
`;

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL("sitemap-index.xml", site);
  return new Response(getRobotsTxt(sitemapURL));
};
