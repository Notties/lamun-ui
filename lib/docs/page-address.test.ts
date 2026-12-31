import { describe, expect, test } from "bun:test"

import sitemap from "@/app/sitemap"
import { routing } from "@/i18n/routing"
import { pageLanguages, pageUrl } from "@/lib/docs/page-address"
import { docLinks } from "@/lib/docs/registry"
import { siteUrl } from "@/lib/site"

describe("page addresses", () => {
  test("start with the language", () => {
    expect(pageUrl("th", "/")).toBe(`${siteUrl}/th`)
    expect(pageUrl("en", "/theme")).toBe(`${siteUrl}/en/theme`)
  })

  test("name every language, and one for everybody else", () => {
    expect(pageLanguages("/theme")).toEqual({
      en: `${siteUrl}/en/theme`,
      th: `${siteUrl}/th/theme`,
      "x-default": `${siteUrl}/theme`,
    })
  })
})

describe("sitemap", () => {
  const urls = sitemap().map(({ url }) => url)

  test("has every page in every language, once each", () => {
    expect(new Set(urls).size).toBe(urls.length)
    expect(urls.length).toBe(docLinks.length * routing.locales.length)
  })

  // Search engines ignore a language that doesn't point back.
  test("lists the addresses each page names for its other languages", () => {
    for (const { alternates } of sitemap()) {
      for (const locale of routing.locales) {
        expect(urls).toContain(alternates!.languages![locale]!)
      }
    }
  })
})
