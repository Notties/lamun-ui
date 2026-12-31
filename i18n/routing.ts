import { defineRouting } from "next-intl/routing"

// The languages of the site. Every address starts with one of them
// (/th/theme, /en/theme), so a link always opens in the language it was copied
// in. An address without one goes to the language picked last on this browser,
// or else the one the browser asks for.
export const routing = defineRouting({
  locales: ["en", "th"],
  /** For a browser that asks for neither. */
  defaultLocale: "en",
  // Remember a picked language for a year instead of only this visit.
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
})
