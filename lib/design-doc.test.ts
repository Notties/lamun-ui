import { describe, expect, test } from "bun:test"

import { designDoc, designDocToMarkdown, themeToDesignMd } from "@/lib/design-doc"
import { arcBlocks, arcComponents } from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import { components } from "@/lib/docs/registry"
import { resolveTheme } from "@/lib/theme-vars"
import { accents, defaultTheme, type ThemeConfig } from "@/lib/themes"

const tokensOnly = {
  foundations: false,
  layout: false,
  components: false,
  accessibility: false,
  rules: false,
}

const cssTokens = {
  "--destructive": "#e03e3e",
  "--success": "#dbecdd",
  "--success-foreground": "#448361",
  "--tag-gray": "#f1f1ef",
  "--shadow-popover": "0 0 0 1px rgba(15, 15, 15, 0.05)",
}

const soft: ThemeConfig = {
  accent: "green",
  neutral: "warm",
  radius: "round",
  spacing: "compact",
  font: "plex",
  thai: "google",
}

describe("designDoc", () => {
  test("always has the theme tokens, then the parts that are included", () => {
    expect(
      designDoc(defaultTheme, { include: tokensOnly }).parts.map((part) => part.heading)
    ).toEqual(["Theme tokens"])
    expect(designDoc(defaultTheme, { cssTokens }).parts.map((part) => part.heading)).toEqual([
      "Theme tokens",
      "Foundations",
      "Layout and spacing",
      "Components",
      "Accessibility",
      "Rules",
    ])
  })

  test("theme token rows carry the value and the utility", () => {
    const [tokens] = designDoc(defaultTheme).parts
    expect(tokens.tables.map((table) => table.heading)).toEqual([
      "Colors",
      "Radius",
      "Spacing",
      "Font",
    ])
    expect(tokens.tables[0].rows.find((row) => row.name === "--primary")).toEqual({
      name: "--primary",
      value: "#0f67e0",
      use: "`bg-primary`",
      color: true,
    })
  })

  test("foundations use the stylesheet's values and skip missing ones", () => {
    const foundations = designDoc(defaultTheme, { cssTokens }).parts[1]
    expect(foundations.tables.map((table) => table.heading)).toEqual([
      "Status colors",
      "Tag colors",
      "Type scale",
      "Sizing",
      "Shadows",
      "Motion: durations",
      "Motion: easings",
      "Motion: distances",
      "Motion: scales",
      "Motion: blur",
      "Transitions",
    ])
    const status = foundations.tables[0]
    expect(status.rows.map((row) => row.name)).toEqual([
      "--destructive",
      "--success",
      "--success-foreground",
    ])
    expect(status.rows[1]).toEqual({
      name: "--success",
      value: "#dbecdd",
      use: "`bg-success`",
      color: true,
    })
  })

  test("components list every registry entry with its import path", () => {
    const part = designDoc(defaultTheme).parts.find((p) => p.heading === "Components")
    const rows = part?.tables.flatMap((table) => table.rows) ?? []
    expect(rows).toHaveLength(components.length + arcComponents.length + beuiComponents.length + arcBlocks.length)
    expect(rows.some((row) => row.name === arcComponents[0].title)).toBe(true)
    expect(rows[0].name).toBe("Button")
    expect(rows[0].value).toBe("`@/components/ui/button`")
  })

  test("every component has a full spec: parts, sizes, an example and accessibility", () => {
    const part = designDoc(defaultTheme).parts.find((p) => p.heading === "Components")
    expect(part?.sections?.map((section) => section.heading)).toEqual(
      components.map((entry) => entry.title)
    )
    for (const section of part?.sections ?? []) {
      const kinds = section.blocks.map((block) =>
        block.type === "list" || block.type === "grid" ? (block.label ?? block.type) : block.type
      )
      for (const kind of ["Measurements", "code", "Do", "Don't", "Accessibility"]) {
        expect([section.heading, kinds.includes(kind)]).toEqual([section.heading, true])
      }
    }
  })

  // transitions.dev's tokens and the recipe each component follows.
  test("foundations list the motion tokens with their usage and the transitions", () => {
    const foundations = designDoc(defaultTheme, { cssTokens }).parts[1]
    const durations = foundations.tables.find((table) => table.heading === "Motion: durations")
    expect(durations?.rows.find((row) => row.name === "--duration-fast")).toEqual({
      name: "--duration-fast",
      value: "250ms",
      use: "`duration-fast` (Icon swap, dropdown and modal open, tabs sliding, page slide)",
    })
    const transitions = foundations.tables.find((table) => table.heading === "Transitions")
    expect(transitions?.rows.find((row) => row.name === "Modal open / close")?.value).toBe(
      "Dialog, AlertDialog, CommandDialog"
    )
  })

  test("components that move describe their motion", () => {
    const part = designDoc(defaultTheme).parts.find((p) => p.heading === "Components")
    const motion = (title: string) =>
      part?.sections
        ?.find((section) => section.heading === title)
        ?.blocks.find((block) => block.type === "list" && block.label === "Motion")
    for (const title of ["Dialog", "Dropdown Menu", "Tooltip", "Sheet", "Tabs", "Checkbox", "Switch", "Collapsible", "Field", "Toast"]) {
      expect([title, motion(title) !== undefined]).toEqual([title, true])
    }
    expect(motion("Button")).toBeUndefined()
  })

  test("layout and accessibility guides are their own parts", () => {
    const parts = designDoc(defaultTheme).parts
    const layout = parts.find((part) => part.heading === "Layout and spacing")
    const access = parts.find((part) => part.heading === "Accessibility")
    expect(layout?.sections?.map((section) => section.heading)).toContain("Page shell")
    expect(access?.sections?.map((section) => section.heading)).toContain("Focus and keyboard")
  })

  test("rules give the contrast of text on the accent, AA for every preset", () => {
    const rulesOf = (accent: ThemeConfig["accent"]) =>
      designDoc({ ...defaultTheme, accent }).parts.find((part) => part.heading === "Rules")?.bullets ?? []
    expect(rulesOf("#f97316").some((rule) => rule.includes("`bg-primary`") && rule.includes("6.4:1"))).toBe(true)
    for (const accent of Object.keys(accents) as (keyof typeof accents)[]) {
      expect(rulesOf(accent).filter((rule) => rule.includes("below WCAG AA")), accent).toEqual([])
    }
  })
})

describe("themeToDesignMd", () => {
  test("writes the parts as Markdown", () => {
    const md = themeToDesignMd(defaultTheme, { cssTokens })
    expect(md.startsWith("# Design system: Default\n")).toBe(true)
    expect(md).toContain("## Theme tokens")
    expect(md).toContain("### Colors")
    expect(md).toContain("| `--primary` | #0f67e0 | `bg-primary` |")
    expect(md).toContain("| `--link` | #0f67e0 | `text-link` |")
    expect(md).toContain("| `--border` | #ececec | `border-border` |")
    expect(md).toContain("| `--ring` | #0f67e0 | `ring-ring` |")
    expect(md).toContain("| `--radius-md` | 14px | `rounded-md` |")
    expect(md).toContain("| `--spacing` | 0.25rem (4px) |")
    expect(md).toContain("| `--font-ui` | Google Sans |")
    expect(md).toContain("| Button | `@/components/ui/button` |")
    expect(md).toContain("## Rules\n\n- ")
    expect(md).toContain("### Button\n\nActions in four sizes")
    expect(md).toContain("**Measurements**\n\n- ")
    expect(md).toContain("```tsx\n")
    expect(md).toContain("## Accessibility")
    expect(md).toContain("### Motion: durations")
    expect(md).toContain("**Motion**\n\n- ")
  })

  test("lists every variable the theme sets", () => {
    const md = themeToDesignMd(defaultTheme, { include: tokensOnly })
    for (const name of Object.keys(resolveTheme(defaultTheme))) {
      expect(md).toContain(`\`${name}\``)
    }
  })

  test("follows the theme, including the templates", () => {
    const md = themeToDesignMd(soft, { include: tokensOnly })
    expect(md.startsWith("# Design system: Forest\n")).toBe(true)
    expect(md).toContain("| `--link` | #427e5e | `text-link` |")
    expect(md).toContain("| `--radius` | 12px |")
    expect(md).toContain("| `--font-ui` | IBM Plex Sans |")
    expect(md).toContain("| `--font-thai` | Google Sans |")
    expect(
      themeToDesignMd({ ...defaultTheme, accent: "#7c3aed" }, { include: tokensOnly })
    ).toStartWith("# Design system: Custom\n")
  })

  test("escapes pipes in table cells", () => {
    const md = designDocToMarkdown({
      title: "T",
      summary: "S",
      note: "N",
      parts: [
        {
          heading: "P",
          tables: [
            {
              heading: "X",
              columns: ["A", "B", "C"],
              nameIsCode: false,
              rows: [{ name: "a|b", value: "v", use: "u" }],
            },
          ],
        },
      ],
    })
    expect(md).toContain("| a\\|b | v | u |")
  })
})
