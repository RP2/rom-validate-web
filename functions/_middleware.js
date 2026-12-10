/**
 * Cloudflare Pages Function — canonical host redirect.
 *
 * Redirects any <project>.pages.dev URL, including branch previews, to the
 * production origin. This is the only server-side function in the project;
 * it does not handle app data.
 */

const CANONICAL_HOST = "arv.rileyperalta.com";
const PAGES_DEV_SUFFIX = ".pages.dev";

export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (url.hostname.endsWith(PAGES_DEV_SUFFIX)) {
    url.protocol = "https:";
    url.hostname = CANONICAL_HOST;
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
