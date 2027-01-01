// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

import sitemap from "@astrojs/sitemap";

import { lastModifiedForPath } from "./src/data/page-dates.ts";

// https://astro.build/config
export default defineConfig({
  site: "https://arv.rileyperalta.com",
  vite: { plugins: [tailwindcss()] },
  integrations: [
    react(),
    sitemap({
      serialize(item) {
        const lastmod = lastModifiedForPath(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  trailingSlash: "always",
});
