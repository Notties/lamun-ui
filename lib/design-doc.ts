import { arcBlocks, arcCategories, arcComponents, type ArcEntry } from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import { componentSpecs } from "@/lib/docs/component-specs"
import { accessibilityGuide, layoutGuide, type GuideSection } from "@/lib/docs/design-guides"
import { shadows, sizeAt, sizing, sizingUse, typeScale } from "@/lib/docs/foundations"
import { motionRecipes, motionTokens } from "@/lib/docs/motion"
import { componentCategories, components } from "@/lib/docs/registry"
import {
  contrastRatio,
  findTemplate,
  resolveAccent,
  resolveTheme,
} from "@/lib/theme-vars"
import { fonts, neutrals, radii, spacings, thaiFonts, type ThemeConfig } from "@/lib/themes"

// DESIGN.md: the theme, and optionally the foundations, components and rules,
// as a document. designDoc() returns it as data; the Markdown and the
// rendered preview on the theme page are both built from that.

export type DesignRow = {
  name: string
  value: string
  /** How to apply it; `code` goes in backticks. */
  use: string
  /** The value is a color, so it can show as a swatch. */
  color?: boolean
}

export type DesignTable = {
  heading: string
  columns: [string, string, string]
  /** The names are tokens, written as code. */
  nameIsCode: boolean
  rows: DesignRow[]
}

/** A piece of a section: a paragraph, a labelled list, a table or code. */
export type DesignBlock =
  | { type: "text"; text: string }
  | { type: "list"; label?: string; items: string[] }
  | { type: "grid"; label?: string; columns: string[]; rows: string[][] }
  | { type: "code"; lang: string; code: string }

/** A titled group of blocks, such as one component's spec. */
export type DesignSection = {
  heading: string
  blocks: DesignBlock[]
}

export type DesignPart = {
  heading: string
  tables: DesignTable[]
  bullets?: string[]
  sections?: DesignSection[]
}

export type DesignDoc = {
  title: string
  summary: string
  note: string
  parts: DesignPart[]
}

/** The optional parts; the theme tokens are always included. */
export type DesignInclude = {
  foundations: boolean
  layout: boolean
  components: boolean
  accessibility: boolean
  rules: boolean
}

export const includeEverything: DesignInclude = {
  foundations: true,
  layout: true,
  components: true,
  accessibility: true,
  rules: true,
}

export type DesignOptions = {
  include?: DesignInclude
  /** Custom properties from app/globals.css, for the foundations. */
  cssTokens?: Record<string, string>
}

const tokenColumns: [string, string, string] = ["Token", "Value", "Tailwind"]

/** How a color is applied: `--muted` → `bg-muted`, `--link` → `text-link`. */
function colorUse(token: string) {
  const name = token.slice(2)
  if (name === "selection") {
    return "`::selection` (no utility)"
  }
  if (name.endsWith("foreground") || name === "link" || name === "icon") {
    return `\`text-${name}\``
  }
  if (name === "border" || name === "input" || name.endsWith("-border")) {
    return `\`border-${name}\``
  }
  if (name === "ring" || name.endsWith("-ring")) {
    return `\`ring-${name}\``
  }
  return `\`bg-${name}\``
}

function colorRow(name: string, value: string): DesignRow {
  return { name, value, use: colorUse(name), color: true }
}

function themeTokens(config: ThemeConfig): DesignPart {
  const vars = resolveTheme(config)
  const entries = Object.entries(vars)

  return {
    heading: "Theme tokens",
    tables: [
      {
        heading: "Colors",
        columns: tokenColumns,
        nameIsCode: true,
        rows: entries
          .filter(
            ([key]) =>
              !key.startsWith("--radius") && key !== "--spacing" && !key.startsWith("--font-")
          )
          .map(([key, value]) => colorRow(key, value)),
      },
      {
        heading: "Radius",
        columns: tokenColumns,
        nameIsCode: true,
        rows: [
          { name: "--radius", value: vars["--radius"], use: "Base of the scale" },
          ...entries
            .filter(([key]) => key.startsWith("--radius-"))
            .map(([key, value]) => ({
              name: key,
              value,
              use: `\`rounded-${key.slice("--radius-".length)}\``,
            })),
        ],
      },
      {
        heading: "Spacing",
        columns: tokenColumns,
        nameIsCode: true,
        rows: [
          {
            name: "--spacing",
            value: `${vars["--spacing"]} (${spacings[config.spacing].value}px)`,
            use: "Every spacing utility is a multiple: `p-4` is 4 ×, `h-7` is 7 ×",
          },
        ],
      },
      {
        heading: "Font",
        columns: tokenColumns,
        nameIsCode: true,
        rows: [
          {
            name: "--font-ui",
            value: fonts[config.font].name,
            use: "`font-sans`, for Latin letters and digits",
          },
          {
            name: "--font-display",
            value: fonts[config.font].display ? "Geist" : fonts[config.font].name,
            use: "`font-heading`, for page titles",
          },
          {
            name: "--font-thai",
            value: thaiFonts[config.thai].name,
            use: "Thai letters, in `font-sans` and `font-heading`",
          },
        ],
      },
    ],
  }
}

const statusTokens = [
  "--destructive",
  "--destructive-foreground",
  "--success",
  "--success-foreground",
  "--warning",
  "--warning-foreground",
  "--overlay",
]

const tagColors = ["gray", "brown", "orange", "yellow", "green", "blue", "purple", "pink", "red"]

function foundations(cssTokens: Record<string, string>, spacing: number): DesignPart {
  const known = (names: string[]) => names.filter((name) => cssTokens[name] !== undefined)

  const tables: DesignTable[] = [
    {
      heading: "Status colors",
      columns: tokenColumns,
      nameIsCode: true,
      rows: known(statusTokens).map((name) => colorRow(name, cssTokens[name])),
    },
    {
      heading: "Tag colors",
      columns: tokenColumns,
      nameIsCode: true,
      rows: known(tagColors.flatMap((tag) => [`--tag-${tag}`, `--tag-${tag}-foreground`])).map(
        (name) => colorRow(name, cssTokens[name])
      ),
    },
    {
      heading: "Type scale",
      columns: ["Style", "Size", "Tailwind"],
      nameIsCode: false,
      rows: typeScale.map((style) => ({
        name: style.name,
        value: style.spec,
        use: `\`${style.className}\` (${style.usage})`,
      })),
    },
    {
      heading: "Sizing",
      columns: ["Element", "Size", "Tailwind"],
      nameIsCode: false,
      rows: sizing.map((entry) => ({
        name: entry.name,
        value: sizeAt(entry.units, spacing),
        use: `\`${entry.className}\` (${sizingUse(entry, spacing)})`,
      })),
    },
    {
      heading: "Shadows",
      columns: tokenColumns,
      nameIsCode: true,
      rows: shadows
        .map((shadow) => ({ ...shadow, name: `--${shadow.className}` }))
        .filter((shadow) => cssTokens[shadow.name] !== undefined)
        .map((shadow) => ({
          name: shadow.name,
          value: cssTokens[shadow.name],
          use: `\`${shadow.className}\` (${shadow.usage})`,
        })),
    },
    ...motionTokens.map(
      (group): DesignTable => ({
        heading: `Motion: ${group.heading.toLowerCase()}`,
        columns: ["Token", "Value", "Use"],
        nameIsCode: true,
        rows: group.tokens.map((token) => ({
          name: token.name,
          value: token.value,
          use: token.utility ? `\`${token.utility}\` (${token.usage})` : token.usage,
        })),
      })
    ),
    {
      heading: "Transitions",
      columns: ["Transition", "Used by", "How it moves"],
      nameIsCode: false,
      rows: motionRecipes.map((recipe) => ({
        name: recipe.name,
        value: recipe.usedBy.join(", "),
        use: recipe.summary,
      })),
    },
  ]

  return { heading: "Foundations", tables: tables.filter((table) => table.rows.length > 0) }
}

/**
 * The specs and guides give px at a 4px base (Compact); how to read them at
 * this theme's spacing.
 */
function scaleNote(spacing: number) {
  return spacing === 4
    ? "Sizes in px below are at this theme's 4px spacing base."
    : `Sizes in px below are at a 4px spacing base (Compact). This theme's base is ${spacing}px: multiply heights, widths, paddings and gaps by ${spacing / 4} (\`h-7\` is ${sizeAt(7, spacing)}). Text sizes, borders and radii don't scale.`
}

function guidePart(heading: string, guide: GuideSection[], spacing?: number): DesignPart {
  return {
    heading,
    tables: [],
    ...(spacing === undefined ? {} : { bullets: [scaleNote(spacing)] }),
    sections: guide.map((section) => ({
      heading: section.heading,
      blocks: [{ type: "list", items: section.items }],
    })),
  }
}

// One component's spec: what it is, its parts, options, sizes, states, an
// example, and the do's, don'ts and accessibility notes.
function componentSection(entry: (typeof components)[number]): DesignSection {
  const spec = componentSpecs.find((candidate) => candidate.slug === entry.slug)
  const blocks: DesignBlock[] = [
    { type: "text", text: entry.description },
    {
      type: "text",
      text: `Import from \`@/components/ui/${entry.file ?? entry.slug}\`${
        spec ? `: ${spec.parts.map((part) => `\`${part}\``).join(", ")}` : ""
      }.`,
    },
  ]
  if (entry.notes?.length) {
    blocks.push({ type: "list", label: "Notes", items: entry.notes })
  }
  if (!spec) {
    return { heading: entry.title, blocks }
  }
  if (spec.options?.length) {
    blocks.push({
      type: "grid",
      label: "Options",
      columns: ["Prop", "Value", "Look"],
      rows: spec.options.flatMap((option) =>
        option.values.map(([value, description]) => [
          `\`${option.part ? `${option.part}.` : ""}${option.prop}\``,
          `\`${value}\`${value === option.default ? " (default)" : ""}`,
          description,
        ])
      ),
    })
  }
  blocks.push({ type: "list", label: "Measurements", items: spec.measurements })
  if (spec.states?.length) {
    blocks.push({
      type: "grid",
      label: "States",
      columns: ["State", "Look"],
      rows: spec.states.map(([state, look]) => [state, look]),
    })
  }
  if (spec.motion?.length) {
    blocks.push({ type: "list", label: "Motion", items: spec.motion })
  }
  blocks.push(
    { type: "code", lang: "tsx", code: spec.example.trim() },
    { type: "list", label: "Do", items: spec.dos },
    { type: "list", label: "Don't", items: spec.donts },
    { type: "list", label: "Accessibility", items: spec.accessibility }
  )
  return { heading: entry.title, blocks }
}

const componentColumns: DesignTable["columns"] = ["Component", "Import", "Use"]

const arcRow = ({ title, source, description }: ArcEntry) => ({
  name: title,
  value: `\`@/${source.replace(/\.tsx$/, "")}\``,
  use: description,
})

function componentList(spacing: number): DesignPart {
  return {
    heading: "Components",
    tables: [
      ...componentCategories.map((category) => ({
        heading: category,
        columns: componentColumns,
        nameIsCode: false,
        rows: components
          .filter((entry) => entry.category === category)
          .map((entry) => ({
            name: entry.title,
            value: `\`@/components/ui/${entry.file ?? entry.slug}\``,
            use: entry.description,
          })),
      })),
      // Vendored, so the list is enough: their props are typed in the source.
      ...arcCategories.map((category) => ({
        heading: `UIArc: ${category.toLowerCase()}`,
        columns: componentColumns,
        nameIsCode: false,
        rows: arcComponents.filter((entry) => entry.category === category).map(arcRow),
      })),
      {
        heading: "beUI: micro interactions",
        columns: componentColumns,
        nameIsCode: false,
        rows: beuiComponents.map(arcRow),
      },
      {
        heading: "UIArc: blocks",
        columns: componentColumns,
        nameIsCode: false,
        rows: arcBlocks.map(arcRow),
      },
    ],
    bullets: [scaleNote(spacing)],
    sections: components.map(componentSection),
  }
}

function rules(config: ThemeConfig): DesignPart {
  const neutral = neutrals[config.neutral]
  const spacing = spacings[config.spacing].value
  const accent = resolveAccent(config.accent, neutral.foreground)
  const ratio = (value: number) =>
    `${value.toFixed(1)}:1${value < 4.5 ? ", below WCAG AA (4.5:1) for small text" : ""}`

  return {
    heading: "Rules",
    tables: [],
    bullets: [
      "Use the tokens through their Tailwind utilities (`bg-primary`, `text-muted-foreground`), never raw color values.",
      "One accent per screen: primary buttons, links, switches, checkboxes and focus rings. Everything else stays gray.",
      "Cards and tables use a 1px border (`border-border`), not a shadow. Menus and popovers use `shadow-popover`; dialogs and sheets use `shadow-dialog`.",
      `Controls are ${sizeAt(9.5, spacing)} tall (\`h-9.5\`), ${sizeAt(8, spacing)} in dense toolbars (\`h-8\`); on touch screens (\`pointer-coarse:\`) they grow to ${sizeAt(11, spacing)} and ${sizeAt(10, spacing)}. Use spacing utilities, not fixed pixels, so the theme's spacing applies.`,
      "Build with the components in `@/components/ui` first, then the UIArc ones in `@/components/arc`, before writing new markup; extend them with `className` for placement, not to restyle them.",
      "Icons are Solar's: import them from `@solar-icons/react/linear`, or from `@solar-icons/react/bold` for selected states and status. 16px in controls, 14px in small buttons, 18px in navigation, with a 1.75 stroke (`--solar-stroke-width` in `app/globals.css`).",
      "Motion is quick and never bounces: use the motion tokens (`duration-fast`, `ease-smooth-out`, `--modal-*`, `--dropdown-*`), pick one by what the motion does, and guard every animation with `motion-reduce:`.",
      "Two weights: `font-normal` and `font-medium`. Nothing is semibold or bold; size and color carry the hierarchy.",
      "Light theme only: no `dark:` styles.",
      "Sentence case for labels, buttons and headings.",
      "Thai text uses the theme's Thai font (`--font-thai`); keep line height at 1.5 or more so tone marks don't clip.",
      `Text on the accent (\`text-primary-foreground\` on \`bg-primary\`): ${ratio(
        contrastRatio(accent.color, accent.foreground)
      )}.`,
      `Accent-colored text (\`text-link\`) on the page: ${ratio(
        contrastRatio(accent.text ?? accent.color, neutral.background)
      )}.`,
    ],
  }
}

/** The theme as a document, with the parts `include` asks for. */
export function designDoc(
  config: ThemeConfig,
  { include = includeEverything, cssTokens = {} }: DesignOptions = {}
): DesignDoc {
  const accent = resolveAccent(config.accent, neutrals[config.neutral].foreground)
  const spacing = spacings[config.spacing]

  const parts = [themeTokens(config)]
  if (include.foundations) {
    parts.push(foundations(cssTokens, spacing.value))
  }
  if (include.layout) {
    parts.push(guidePart("Layout and spacing", layoutGuide, spacing.value))
  }
  if (include.components) {
    parts.push(componentList(spacing.value))
  }
  if (include.accessibility) {
    parts.push(guidePart("Accessibility", accessibilityGuide))
  }
  if (include.rules) {
    parts.push(rules(config))
  }

  return {
    title: `Design system: ${findTemplate(config)?.name ?? "Custom"}`,
    summary: [
      `Accent ${accent.name === "Custom" ? accent.color : accent.name}`,
      `Gray ${neutrals[config.neutral].name}`,
      `Radius ${radii[config.radius].value}px`,
      `Spacing ${spacing.name} (${spacing.value}px)`,
      `Font ${fonts[config.font].name}, ${thaiFonts[config.thai].name} for Thai`,
    ].join(" · "),
    note: "Generated from the theme page. Read it before building a screen: use the components and tokens below through their Tailwind utilities, never raw values.",
    parts,
  }
}

/** A table cell: a pipe would end the cell early. */
function cell(text: string) {
  return text.replace(/\|/g, "\\|")
}

function blockToMarkdown(block: DesignBlock): string[] {
  switch (block.type) {
    case "text":
      return [block.text]
    case "list":
      return [
        ...(block.label ? [`**${block.label}**`, ""] : []),
        ...block.items.map((item) => `- ${item}`),
      ]
    case "grid":
      return [
        ...(block.label ? [`**${block.label}**`, ""] : []),
        `| ${block.columns.join(" | ")} |`,
        `| ${block.columns.map(() => "---").join(" | ")} |`,
        ...block.rows.map((row) => `| ${row.map(cell).join(" | ")} |`),
      ]
    case "code":
      return ["```" + block.lang, block.code, "```"]
  }
}

export function designDocToMarkdown(doc: DesignDoc) {
  const lines = [`# ${doc.title}`, "", doc.summary, "", doc.note]

  for (const part of doc.parts) {
    lines.push("", `## ${part.heading}`)
    for (const table of part.tables) {
      lines.push(
        "",
        `### ${table.heading}`,
        "",
        `| ${table.columns.join(" | ")} |`,
        "| --- | --- | --- |",
        ...table.rows.map((row) => {
          const name = table.nameIsCode ? `\`${row.name}\`` : row.name
          return `| ${cell(name)} | ${cell(row.value)} | ${cell(row.use)} |`
        })
      )
    }
    if (part.bullets) {
      lines.push("", ...part.bullets.map((bullet) => `- ${bullet}`))
    }
    for (const section of part.sections ?? []) {
      lines.push("", `### ${section.heading}`)
      for (const block of section.blocks) {
        lines.push("", ...blockToMarkdown(block))
      }
    }
  }

  lines.push("")
  return lines.join("\n")
}

export function themeToDesignMd(config: ThemeConfig, options?: DesignOptions) {
  return designDocToMarkdown(designDoc(config, options))
}
