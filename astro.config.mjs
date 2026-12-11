// @ts-check
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

let outputDirectory = fileURLToPath(new URL("./dist/", import.meta.url));
/** @type {Set<string> | undefined} */
let noindexUrls;

/** @type {import("astro").AstroIntegration} */
const noindexSitemapFilter = {
  name: "axis:noindex-sitemap-filter",
  hooks: {
    "astro:config:done": ({ config }) => {
      outputDirectory = fileURLToPath(config.outDir);
      noindexUrls = undefined;
    },
  },
};

/**
 * @param {string} tag
 * @param {string} name
 */
function getAttribute(tag, name) {
  const match = tag.match(
    new RegExp(
      `(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
      "i",
    ),
  );
  return match?.[1] ?? match?.[2] ?? match?.[3];
}

/** @param {string} value */
function decodeHtmlEntities(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&apos;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

/** @returns {Set<string>} */
function getNoindexUrls() {
  if (noindexUrls) return noindexUrls;

  const excludedUrls = new Set();
  noindexUrls = excludedUrls;

  /** @param {string} directory */
  function visitDirectory(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) {
        visitDirectory(path);
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        const html = readFileSync(path, "utf8");
        const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(
          ([tag]) => tag,
        );
        const isNoindex = metaTags.some((tag) => {
          if (getAttribute(tag, "name")?.toLowerCase() !== "robots") {
            return false;
          }

          return getAttribute(tag, "content")
            ?.split(",")
            .some((directive) => directive.trim().toLowerCase() === "noindex");
        });

        if (!isNoindex) continue;

        const robotsTag = metaTags.find(
          (tag) => getAttribute(tag, "name")?.toLowerCase() === "robots",
        );
        const sitemapUrl =
          robotsTag && getAttribute(robotsTag, "data-sitemap-url");
        const canonicalTag = [...html.matchAll(/<link\b[^>]*>/gi)]
          .map(([tag]) => tag)
          .find((tag) => getAttribute(tag, "rel")?.toLowerCase() === "canonical");
        const canonicalUrl =
          sitemapUrl ??
          (canonicalTag && getAttribute(canonicalTag, "href"));

        if (!canonicalUrl) {
          throw new Error(
            `Cannot exclude noindex page from sitemap because it has no sitemap or canonical URL: ${path}`,
          );
        }

        excludedUrls.add(decodeHtmlEntities(canonicalUrl));
      }
    }
  }

  visitDirectory(outputDirectory);
  return excludedUrls;
}

// https://astro.build/config
export default defineConfig({
  site: "https://example.com",
  integrations: [
    react(),
    noindexSitemapFilter,
    sitemap({
      filter: (url) => !getNoindexUrls().has(url),
    }),
  ],
});
