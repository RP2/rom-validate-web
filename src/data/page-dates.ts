// Content revision dates. Used for sitemap lastmod and schema dateModified.
// Update a date only when the page content changes.

export const PAGE_UPDATED = {
  home: "2027-01-01",
  about: "2027-01-01",
  privacy: "2026-12-20",
  legal: "2026-12-14",
  platforms: "2027-01-01",
  guides: "2027-01-01",
} as const;

const EXACT: Record<string, string> = {
  "/": PAGE_UPDATED.home,
  "/about/": PAGE_UPDATED.about,
  "/privacy/": PAGE_UPDATED.privacy,
  "/legal/": PAGE_UPDATED.legal,
  "/platforms/": PAGE_UPDATED.platforms,
  "/guides/": PAGE_UPDATED.guides,
};

export function lastModifiedForPath(pathname: string): string | undefined {
  const exact = EXACT[pathname];
  if (exact) return exact;
  if (pathname.startsWith("/platforms/")) return PAGE_UPDATED.platforms;
  if (pathname.startsWith("/guides/")) return PAGE_UPDATED.guides;
  return undefined;
}
