import type { Locale } from "next-intl"

import { routing } from "@/i18n/routing"
import { siteUrl } from "@/lib/site"

/** A page's full address in one language: "/theme" → "https://…/th/theme". */
export function pageUrl(locale: Locale, path: string) {
  return `${siteUrl}/${locale}${path === "/" ? "" : path}`
}

/**
 * The same page in every language, for search engines to pick from. For a reader
 * of any other language it's the address without one, which asks the browser.
 */
export function pageLanguages(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((locale) => [locale, pageUrl(locale, path)])),
    "x-default": `${siteUrl}${path}`,
  }
}
