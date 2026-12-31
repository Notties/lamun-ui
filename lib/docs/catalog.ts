import { arcBlocks, arcComponents, INTERACTIONS, type ArcEntry } from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import { navFolderId, type NavGroupId } from "@/lib/docs/nav"
import { components, type ComponentEntry, type NavLink } from "@/lib/docs/registry"

// Everything a page can be built with, for the All components page.

/**
 * Components without a surface of their own, or whose fill is close to the
 * preview's gray. They sit on a card in real screens, so here too.
 */
export const drawnOnCard = new Set([
  "accordion", "activity-heatmap", "announcement-bar", "approval-route", "bar-chart",
  "brush-chart", "button", "calendar", "chat-thread", "data-table", "donut-chart", "field",
  "gauge", "line-chart", "milestone-timeline", "resizable-panels", "rich-text-editor", "ridgeline",
  "scrub-input", "separator", "slope-chart", "sparkline", "spinner",
  "streamgraph", "table", "timeline", "treemap", "usage-meter",
  "waffle-chart",
])

/**
 * Components that fill with the preview's gray on hover and would vanish into
 * it. They sit on a card on their own page; their previews on All components
 * don't answer the pointer, so those stay on gray.
 */
export const hoversOnCard = new Set([
  "combobox", "date-picker", "date-range-picker", "expandable-card",
  "expanding-search", "file-dropzone", "inline-edit", "money-input",
  "morph-select", "multi-select", "otp-input", "reactions", "select",
  "time-picker",
])

/** Components that lay out a page, so their cards draw them as wide as a block. */
const drawnWide = new Set(["side-panel"])

export const catalogKinds = ["components", "micro-interactions", "blocks"] as const

export type CatalogKind = (typeof catalogKinds)[number]

export type CatalogEntry = NavLink & {
  slug: string
  kind: CatalogKind
  /** What it's for, like its folder in the sidebar; interactions have none. */
  group?: NavGroupId
  /** The size of what its card draws. */
  size: "component" | "block"
  /** The demo its card draws. */
  demo: string
}

const fromPage =
  (kind: CatalogKind) =>
  (entry: ComponentEntry | ArcEntry): CatalogEntry => ({
    slug: entry.slug,
    href: `/components/${entry.slug}`,
    title: entry.title,
    icon: entry.icon,
    kind,
    group: entry.category === INTERACTIONS ? undefined : navFolderId(entry.category),
    size:
      drawnWide.has(entry.slug) || ("source" in entry && entry.source.includes("/blocks/"))
        ? "block"
        : "component",
    demo: entry.demos[0].name,
  })

const byTitle = (a: { title: string }, b: { title: string }) =>
  a.title.localeCompare(b.title, "en")

export const catalog: CatalogEntry[] = [
  ...[...components, ...arcComponents].sort(byTitle).map(fromPage("components")),
  ...beuiComponents.toSorted(byTitle).map(fromPage("micro-interactions")),
  ...arcBlocks.toSorted(byTitle).map(fromPage("blocks")),
]

export type CatalogView = { kind: CatalogKind | "all"; group?: NavGroupId }

/**
 * What `/components?show=…` shows: a kind ("blocks") or one group of it
 * ("marketing"), by the ids of the sidebar. Anything else shows everything.
 */
export function catalogView(show: string | null): CatalogView {
  const kind = catalogKinds.find((name) => name === show)
  if (kind) {
    return { kind }
  }
  const entry = catalog.find(({ group }) => group && group === show)
  return entry ? { kind: entry.kind, group: entry.group } : { kind: "all" }
}
