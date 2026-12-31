import { describe, expect, test } from "bun:test"

import {
  contrastRatio,
  findTemplate,
  isThemeConfig,
  normalizeHex,
  parseSavedTheme,
  parseThemeConfig,
  resolveTheme,
  sameTheme,
  THEME_VERSION,
  themeToConfigSnippet,
  themeToCss,
} from "@/lib/theme-vars"
import { accents, defaultTheme, neutrals, themeTemplates, type AccentId, type NeutralId } from "@/lib/themes"

const notion = themeTemplates.find((template) => template.id === "notion")!.config

describe("resolveTheme", () => {
  test("the default theme reproduces the reference values", () => {
    const vars = resolveTheme(defaultTheme)
    expect(vars["--primary"]).toBe("#0f67e0")
    expect(vars["--foreground"]).toBe("#171717")
    expect(vars["--radius"]).toBe("20px")
    expect(vars["--radius-sm"]).toBe("8px")
    expect(vars["--radius-md"]).toBe("14px")
    expect(vars["--radius-xl"]).toBe("20px")
    expect(vars["--radius-2xl"]).toBe("24px")
    expect(vars["--spacing"]).toBe("0.25rem")
    expect(vars["--font-ui"]).toBe("var(--font-google-latin)")
    expect(vars["--font-display"]).toBe("var(--font-google-latin)")
  })

  test("the Notion template has warm grays and a soft blue", () => {
    const vars = resolveTheme(notion)
    expect(vars["--primary"]).toBe("#1f74c8")
    expect(vars["--primary-hover"]).toBe("#1b66b0")
    expect(vars["--foreground"]).toBe("#2c2c2b")
    expect(vars["--sidebar"]).toBe("#f9f8f7")
    expect(vars["--accent"]).toBe("rgba(55, 53, 47, 0.06)")
    expect(vars["--radius"]).toBe("8px")
    expect(vars["--radius-md"]).toBe("6px")
    expect(vars["--radius-xl"]).toBe("10px")
    expect(vars["--spacing"]).toBe("0.28125rem")
  })

  test("spacing sets Tailwind's base unit", () => {
    const compact = resolveTheme({ ...defaultTheme, spacing: "compact" })
    expect(compact["--spacing"]).toBe("0.25rem")
    const spacious = resolveTheme({ ...defaultTheme, spacing: "spacious" })
    expect(spacious["--spacing"]).toBe("0.3125rem")
  })

  test("Inter keeps Geist for large headings", () => {
    const vars = resolveTheme({ ...defaultTheme, font: "inter" })
    expect(vars["--font-ui"]).toBe("var(--font-inter)")
    expect(vars["--font-display"]).toBe("var(--font-geist)")
  })

  test("every template sets the same variables", () => {
    const keys = Object.keys(resolveTheme(defaultTheme)).sort()
    for (const template of themeTemplates) {
      expect(Object.keys(resolveTheme(template.config)).sort()).toEqual(keys)
    }
  })

  test("a custom accent derives hover and readable text", () => {
    const dark = resolveTheme({ ...defaultTheme, accent: "#7c3aed" })
    expect(dark["--primary"]).toBe("#7c3aed")
    expect(dark["--primary-hover"]).toBe(
      "color-mix(in oklab, #7c3aed, black 14%)"
    )
    expect(dark["--primary-foreground"]).toBe("#ffffff")

    const light = resolveTheme({ ...defaultTheme, accent: "#FFD60A" })
    expect(light["--primary"]).toBe("#ffd60a")
    expect(light["--primary-foreground"]).toBe(neutrals.arc.foreground)
  })

  test("accent text defaults to the accent color", () => {
    expect(resolveTheme(defaultTheme)["--link"]).toBe("#0f67e0")
    const vars = resolveTheme(notion)
    expect(vars["--link"]).toBe("#1f74c8")
    // On the info tint, accent text darkens a step to stay at 4.5:1.
    expect(vars["--info-foreground"]).toBe("#1d6bb8")
  })

  test("an accent too light for text brings a darker one for it", () => {
    const vars = resolveTheme({ ...notion, accent: "yellow" })
    expect(vars["--primary"]).toBe("#cb912f")
    expect(vars["--link"]).toBe("#956a22")
    expect(vars["--ring"]).toBe("#956a22")
  })

  test("radius scales from the base", () => {
    const vars = resolveTheme({ ...defaultTheme, radius: "round" })
    expect(vars["--radius-sm"]).toBe("6px")
    expect(vars["--radius-lg"]).toBe("12px")
    expect(vars["--radius-4xl"]).toBe("36px")
  })
})

describe("color helpers", () => {
  test("normalizeHex expands short hex and lowercases", () => {
    expect(normalizeHex("#F80")).toBe("#ff8800")
    expect(normalizeHex("#2383E2")).toBe("#2383e2")
  })

  test("contrastRatio follows WCAG", () => {
    expect(contrastRatio("#ffffff", "#000000")).toBeCloseTo(21, 5)
    expect(contrastRatio("#2383e2", "#ffffff")).toBeCloseTo(3.88, 2)
  })

  test("every preset accent keeps its text readable at large sizes", () => {
    for (const accent of Object.values(accents)) {
      expect(
        contrastRatio(accent.color, accent.foreground)
      ).toBeGreaterThanOrEqual(3)
    }
  })

  test("accent text shades pass AA on the page and on muted surfaces", () => {
    const shades = Object.values(accents).flatMap((accent) =>
      accent.text ? [accent.text] : []
    )
    expect(shades.length).toBeGreaterThan(0)
    for (const shade of shades) {
      expect(contrastRatio(shade, "#ffffff")).toBeGreaterThanOrEqual(4.5)
    }
    // A gray darker than the shade allows for gets a darker link.
    for (const accent of Object.keys(accents) as AccentId[]) {
      for (const neutral of Object.keys(neutrals) as NeutralId[]) {
        const vars = resolveTheme({ ...defaultTheme, accent, neutral })
        expect(contrastRatio(vars["--link"], vars["--muted"])).toBeGreaterThanOrEqual(4.5)
      }
    }
  })
})

describe("config", () => {
  test("isThemeConfig accepts presets and hex accents only", () => {
    expect(isThemeConfig(defaultTheme)).toBe(true)
    expect(isThemeConfig({ ...defaultTheme, accent: "#123abc" })).toBe(true)
    expect(isThemeConfig({ ...defaultTheme, accent: "teal" })).toBe(false)
    expect(isThemeConfig({ ...defaultTheme, accent: "#12345" })).toBe(false)
    expect(isThemeConfig({ ...defaultTheme, radius: "huge" })).toBe(false)
    expect(isThemeConfig({ ...defaultTheme, spacing: "huge" })).toBe(false)
    expect(
      isThemeConfig({ accent: "blue", neutral: "warm", radius: "default", font: "inter" })
    ).toBe(false)
    expect(isThemeConfig({ accent: "blue" })).toBe(false)
    expect(isThemeConfig(null)).toBe(false)
  })

  test("parseThemeConfig reads themes saved before spacing existed", () => {
    const old = { accent: "orange", neutral: "warm", radius: "default", font: "inter" }
    expect(parseThemeConfig(old)).toEqual({ ...notion, accent: "orange", font: "inter" })
    expect(parseThemeConfig({ ...old, accent: "teal" })).toBeNull()
    expect(parseThemeConfig({ ...old, spacing: "huge" })).toBeNull()
    expect(parseThemeConfig(null)).toBeNull()
    expect(parseThemeConfig("blue")).toBeNull()
  })

  test("parseThemeConfig maps Comfortable's 4.5px to default", () => {
    const saved = { accent: "orange", neutral: "warm", radius: "default", spacing: "comfortable", font: "inter" }
    expect(parseThemeConfig(saved)).toEqual({ ...notion, accent: "orange", spacing: "default", font: "inter" })
  })

  test("parseThemeConfig gives themes from before the Thai font could be picked the default one", () => {
    const { thai, ...before } = { ...defaultTheme, thai: "noto" } as const
    expect(parseThemeConfig(before)).toEqual(defaultTheme)
    expect(parseThemeConfig({ ...before, thai })).toEqual({ ...defaultTheme, thai })
    expect(parseThemeConfig({ ...before, thai: "comic" })).toBeNull()
  })

  test("parseSavedTheme moves themes from before to Google Sans, unless another font was picked", () => {
    const inter = { ...defaultTheme, accent: "orange", font: "inter" } as const
    expect(parseSavedTheme({ config: inter })).toEqual({ ...inter, font: "google" })
    expect(parseSavedTheme({ config: { ...inter, font: "plex" } })).toEqual({ ...inter, font: "plex" })
    expect(parseSavedTheme({ version: THEME_VERSION, config: inter })).toEqual(inter)
    expect(parseSavedTheme({ config: { ...inter, accent: "teal" } })).toBeNull()
    expect(parseSavedTheme(null)).toBeNull()
  })

  test("sameTheme compares every option", () => {
    expect(sameTheme(defaultTheme, { ...defaultTheme })).toBe(true)
    expect(sameTheme(defaultTheme, { ...defaultTheme, spacing: "default" })).toBe(
      false
    )
    expect(sameTheme(defaultTheme, { ...defaultTheme, thai: "noto" })).toBe(false)
  })

  test("snippets", () => {
    const orange = { ...defaultTheme, accent: "orange" } as const
    expect(themeToConfigSnippet(orange)).toContain('accent: "orange",')
    expect(themeToConfigSnippet(orange)).toContain('spacing: "compact",')
    expect(themeToCss(orange)).toContain("--primary: #af5d0b;")
    expect(themeToCss(orange).startsWith(":root {")).toBe(true)
  })

  test("findTemplate recognises a template's config", () => {
    expect(findTemplate(defaultTheme)?.id).toBe("default")
    expect(findTemplate({ ...defaultTheme, accent: "purple", neutral: "cool", radius: "round" })?.id).toBe(
      "lavender"
    )
    expect(findTemplate({ ...defaultTheme, accent: "#123456" })).toBeUndefined()
  })
})
