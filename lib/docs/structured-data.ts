import type { Locale } from "next-intl"

import { routing } from "@/i18n/routing"
import { pageUrl } from "@/lib/docs/page-address"
import { siteConfig, siteUrl } from "@/lib/site"

// What a page is about in schema.org's words, which search engines read.

/** The site, and the code it's about. */
export function aboutSite(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteConfig.name,
        alternateName: ["Lamun", "ละมุน"],
        url: pageUrl(locale, "/"),
        description,
        inLanguage: routing.locales,
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${siteUrl}/#code`,
        name: siteConfig.name,
        description,
        codeRepository: siteConfig.repository,
        license: siteConfig.license,
        programmingLanguage: "TypeScript",
        runtimePlatform: "React",
      },
    ],
  }
}

/** The pages above a page, the first one first and the page itself last. */
export function breadcrumbs(locale: Locale, pages: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: pages.map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: pageUrl(locale, path),
    })),
  }
}
