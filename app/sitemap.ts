import type { MetadataRoute } from "next"

import { routing } from "@/i18n/routing"
import { pageLanguages, pageUrl } from "@/lib/docs/page-address"
import { docLinks } from "@/lib/docs/registry"

/** Every page in every language, each with its address in the others. */
export default function sitemap(): MetadataRoute.Sitemap {
  return docLinks.flatMap(({ href }) =>
    routing.locales.map((locale) => ({
      url: pageUrl(locale, href),
      alternates: { languages: pageLanguages(href) },
    }))
  )
}
