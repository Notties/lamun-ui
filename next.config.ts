import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { resolveSiteUrl } from "./lib/site";

const nextConfig: NextConfig = {
  // The site's own address, for search engines and link previews.
  env: { SITE_URL: resolveSiteUrl(process.env) },
  experimental: {
    agentFeedback: true,
    // Much of the first compile is the React compiler. Its faster version is
    // still experimental, so what's built for real goes through the usual one.
    turbopackRustReactCompiler: process.env.NODE_ENV === "development",
  },
  // Next's own badge sits in the bottom left corner while developing, on top
  // of whatever a sidebar has there. Errors still show without it.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Pages that are written when someone first opens them show these files, which
  // a server gets only if they're named here.
  outputFileTracingIncludes: {
    "/*": ["components/demos/*.tsx", "app/globals.css"],
  },
  turbopack: {
    rules: {
      "*.css": {
        // CSS Modules (components/arc) have no Tailwind in them, and the
        // rename below would stop Turbopack from scoping their classes.
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Finds i18n/request.ts, where next-intl gets each page's language and words.
export default createNextIntlPlugin()(nextConfig);
