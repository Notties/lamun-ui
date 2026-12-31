import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { join } from "node:path"

import { parseCssTokens } from "@/lib/css-tokens"
import { contrastRatio, resolveTheme } from "@/lib/theme-vars"
import { accents, defaultTheme, neutrals, type AccentId, type NeutralId } from "@/lib/themes"

// WCAG 2.2 AA: text 4.5:1; input borders, focus rings and icons 3:1.
const TEXT = 4.5
const UI = 3

// "rgba(r, g, b, a)" painted over a hex background, as a hex color.
function over(color: string, background: string) {
  const match = color.match(/rgba?\(([^)]+)\)/)
  if (!match) return color
  const [r, g, b, a = 1] = match[1].split(",").map(Number)
  const base = [1, 3, 5].map((i) => parseInt(background.slice(i, i + 2), 16))
  const mixed = [r, g, b].map((c, i) => Math.round(c * a + base[i] * (1 - a)))
  return `#${mixed.map((c) => c.toString(16).padStart(2, "0")).join("")}`
}

function ratio(foreground: string, background: string) {
  return Math.round(contrastRatio(foreground, background) * 100) / 100
}

const themes = (Object.keys(accents) as AccentId[]).flatMap((accent) =>
  (Object.keys(neutrals) as NeutralId[]).map((neutral) => ({
    name: `${accent} on ${neutral}`,
    accent,
    vars: resolveTheme({ ...defaultTheme, accent, neutral }),
  }))
)

// Every pair below the target, as "where: fg on bg = ratio"; the tests expect none.
function below(pairs: [string, string, string, number][]) {
  return pairs
    .filter(([, foreground, background, target]) => contrastRatio(foreground, background) < target)
    .map(([where, foreground, background]) => `${where}: ${foreground} on ${background} = ${ratio(foreground, background)}`)
}

describe("every theme reads at WCAG AA", () => {
  test("secondary text on the page, muted surfaces and secondary fills", () => {
    expect(
      below(
        themes.flatMap(({ name, vars }) => [
          ...(["--background", "--muted", "--secondary"] as const).map(
            (surface) => [`${name} muted text on ${surface}`, vars["--muted-foreground"], vars[surface], TEXT] as [string, string, string, number]
          ),
          [`${name} sidebar text`, vars["--sidebar-foreground"], vars["--sidebar"], TEXT] as [string, string, string, number],
        ])
      )
    ).toEqual([])
  })

  test("links and accent text on the page and on muted surfaces", () => {
    expect(
      below(
        themes.flatMap(({ name, vars }) =>
          (["--background", "--muted"] as const).map(
            (surface) => [`${name} link on ${surface}`, vars["--link"], vars[surface], TEXT] as [string, string, string, number]
          )
        )
      )
    ).toEqual([])
  })

  test("accent text on the info tint (New badges, info alerts)", () => {
    expect(
      below(
        themes.flatMap(({ name, vars }) => {
          // --info is the accent at 10% over the page or a muted surface.
          const accent = vars["--info"].match(/#[0-9a-f]{6}/)![0]
          const rgba = `rgba(${[1, 3, 5].map((i) => parseInt(accent.slice(i, i + 2), 16)).join(", ")}, 0.1)`
          return (["--background", "--muted", "--sidebar"] as const).map(
            (surface) => [`${name} info on ${surface}`, vars["--info-foreground"], over(rgba, vars[surface]), TEXT] as [string, string, string, number]
          )
        })
      )
    ).toEqual([])
  })

  test("text on the primary button", () => {
    expect(
      below(
        themes.map(({ name, vars }) => [`${name} button`, vars["--primary-foreground"], vars["--primary"], TEXT] as [string, string, string, number])
      )
    ).toEqual([])
  })

  // Input borders stay light (about 1.3–1.4:1) by choice; see `input` in lib/themes.ts.
  test("focus rings, icons and faint text", () => {
    expect(
      below(
        themes.flatMap(({ name, vars }) =>
          (["--ring", "--icon", "--faint-foreground"] as const).map(
            (token) => [`${name} ${token}`, vars[token], vars["--background"], UI] as [string, string, string, number]
          )
        )
      )
    ).toEqual([])
  })

  test("a custom accent gets a readable text shade", () => {
    expect(
      below(
        (["#ffd60a", "#22c55e", "#ff6900", "#7c3aed"] as const).flatMap((accent) => {
          const vars = resolveTheme({ ...defaultTheme, accent })
          return [
            [`${accent} link`, vars["--link"], vars["--muted"], TEXT],
            [`${accent} ring`, vars["--ring"], vars["--background"], UI],
          ] as [string, string, string, number][]
        })
      )
    ).toEqual([])
  })
})

describe("the fixed colors in app/globals.css read at WCAG AA", () => {
  const tokens = parseCssTokens(
    readFileSync(join(import.meta.dir, "..", "app", "globals.css"), "utf8")
  )
  const tags = ["gray", "brown", "orange", "yellow", "green", "blue", "purple", "pink", "red"]

  test("tag text on its fill and on the page", () => {
    expect(
      below(
        tags.flatMap((tag) => [
          [`${tag} tag`, tokens[`--tag-${tag}-foreground`], tokens[`--tag-${tag}`], TEXT],
          [`${tag} text`, tokens[`--tag-${tag}-foreground`], "#ffffff", TEXT],
        ] as [string, string, string, number][])
      )
    ).toEqual([])
  })

  test("errors, success marks, and text on the destructive button", () => {
    expect(
      below([
        ["error text", tokens["--destructive"], "#ffffff", TEXT],
        ["destructive button", tokens["--destructive-foreground"], tokens["--destructive"], TEXT],
        // Success green marks dots and icons, not text.
        ["success dot", tokens["--success-foreground"], tokens["--success"], UI],
        ["success icon", tokens["--success-foreground"], "#ffffff", UI],
      ])
    ).toEqual([])
  })

  test("how late something is, in words, on a row that's picked", () => {
    const { "--info": info, ...vars } = resolveTheme(defaultTheme)
    const accent = info.match(/#[0-9a-f]{6}/)![0]
    const tint = `rgba(${[1, 3, 5].map((i) => parseInt(accent.slice(i, i + 2), 16)).join(", ")}, 0.1)`
    expect(
      below(
        (["--background", "--sidebar"] as const).flatMap((surface) =>
          ["--warning-foreground", "--destructive"].map(
            (token) => [`${token} on ${surface}`, tokens[token], over(tint, vars[surface]), TEXT] as [string, string, string, number]
          )
        )
      )
    ).toEqual([])
  })

  test("inline code (red on the subtle fill) in every gray", () => {
    expect(
      below(
        Object.entries(neutrals).map(
          ([id, neutral]) => [`${id} inline code`, tokens["--tag-red-foreground"], over(neutral.subtle, neutral.background), TEXT] as [string, string, string, number]
        )
      )
    ).toEqual([])
  })
})
