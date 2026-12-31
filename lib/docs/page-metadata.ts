import type { Metadata } from "next"
import type { Locale } from "next-intl"
import { getLocale, getTranslations } from "next-intl/server"

import englishImage from "@/app/share/en.png"
import thaiImage from "@/app/share/th.png"
import { routing } from "@/i18n/routing"
import { pageLanguages, pageUrl } from "@/lib/docs/page-address"
import type { NamedPage } from "@/lib/docs/registry"
import { siteConfig } from "@/lib/site"

/** The picture beside a shared link, and the language's name in Open Graph. */
const sharing = {
  en: { image: englishImage, locale: "en_US" },
  th: { image: thaiImage, locale: "th_TH" },
} satisfies Record<Locale, unknown>

type PageText = {
  /** Followed by the site's name, unless it's `absolute`. */
  title: string | { absolute: string }
  description: string
}

/** The browser tab, link previews and search results of a page, in the reader's language. */
export async function describePage(path: string, { title, description }: PageText): Promise<Metadata> {
  const locale = await getLocale()
  const t = await getTranslations("metadata")
  const { image } = sharing[locale]
  const url = pageUrl(locale, path)

  return {
    title,
    description,
    alternates: { canonical: url, languages: pageLanguages(path) },
    // Next adds the title and description, as the browser tab has them.
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      url,
      locale: sharing[locale].locale,
      alternateLocale: routing.locales
        .filter((other) => other !== locale)
        .map((other) => sharing[other].locale),
      images: [{ url: image.src, width: image.width, height: image.height, alt: t("image") }],
    },
    // The rest comes from Open Graph.
    twitter: { card: "summary_large_image" },
  }
}

/** The same for a page named in messages/*.json, with other words where they're given. */
export async function pageMetadata(path: NamedPage, text?: Partial<PageText>) {
  const t = await getTranslations("pages")

  return describePage(path, {
    title: t(`${path}.title`),
    description: t(`${path}.description`),
    ...text,
  })
}
