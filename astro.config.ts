import { defineConfig } from "astro/config";
import { createNoindexSitemapFilter } from "./config.helper";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

const noindexSitemapFilter = createNoindexSitemapFilter();

// https://astro.build/config
export default defineConfig({
  site: "https://example.com",
  integrations: [
    react(),
    noindexSitemapFilter.integration,
    sitemap({ filter: noindexSitemapFilter.filter }),
  ],
});
