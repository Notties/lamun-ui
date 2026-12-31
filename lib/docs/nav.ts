import {
  BellIcon,
  BoxMinimalisticIcon,
  Chart2Icon,
  CompassIcon,
  CursorIcon,
  GalleryIcon,
  LayersMinimalisticIcon,
  MagicWandIcon,
  MegaphoneIcon,
  PaletteIcon,
  PanelsTopLeftIcon,
  SettingsIcon,
  TextFieldIcon,
  TextFormatIcon,
  Widget5Icon,
} from "@solar-icons/react/linear"

import {
  arcBlocks,
  arcCategories,
  arcComponents,
  blockCategories,
  type ArcCategory,
  type ArcEntry,
  type BlockCategory,
} from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import {
  components,
  foundations,
  gettingStarted,
  type DocStatus,
  type NavLink,
} from "@/lib/docs/registry"
import type messages from "@/messages/en.json"

// The docs navigation: a few plain links, then a section per kind of piece (a
// foundation, a component, a micro interaction, a block made of them)
// that opens and closes, with the components and blocks in folders by
// what they're for. Plain data, so the sidebar and its pre-paint script (a
// server component) can both use it.

/** A group of pages, named in messages/*.json under `nav.groups`. */
export type NavGroupId = keyof typeof messages.nav.groups

export type NavFolder = { id: NavGroupId; icon: NavLink["icon"]; links: NavLink[] }

export type NavSection = {
  id: NavGroupId
  icon: NavLink["icon"]
  /** How many pages it holds. */
  count: number
  links?: NavLink[]
  folders?: NavFolder[]
}

const categoryIcons: Record<ArcCategory | BlockCategory, NavLink["icon"]> = {
  Actions: CursorIcon,
  Inputs: TextFieldIcon,
  Display: GalleryIcon,
  Charts: Chart2Icon,
  Navigation: CompassIcon,
  Overlays: LayersMinimalisticIcon,
  Feedback: BellIcon,
  "Text effects": TextFormatIcon,
  Utility: SettingsIcon,
  App: PanelsTopLeftIcon,
  Marketing: MegaphoneIcon,
}

type GroupIdOf<Category extends string> = Category extends `${infer First} ${infer Rest}`
  ? `${Lowercase<First>}-${GroupIdOf<Rest>}`
  : Lowercase<Category>

/** A category's folder: "Text effects" → "text-effects". */
export function navFolderId<Category extends ArcEntry["category"]>(category: Category) {
  return category.toLowerCase().replace(/[^a-z]+/g, "-") as GroupIdOf<Category>
}

type ComponentPage = {
  slug: string
  title: string
  icon: NavLink["icon"]
  category: ArcEntry["category"]
  status?: DocStatus
}

const toLinks = (pages: ComponentPage[]): NavLink[] =>
  pages
    .toSorted((a, b) => a.title.localeCompare(b.title, "en"))
    .map(({ slug, title, icon, status }) => ({ href: `/components/${slug}`, title, icon, status }))

const toFolders = (
  categories: readonly (ArcCategory | BlockCategory)[],
  pages: ComponentPage[]
): NavFolder[] =>
  categories.map((category) => ({
    id: navFolderId(category),
    icon: categoryIcons[category],
    links: toLinks(pages.filter((page) => page.category === category)),
  }))

/** The links above the sections. */
export const navLinks: NavLink[] = gettingStarted

export const navSections: NavSection[] = [
  {
    id: "foundations",
    icon: PaletteIcon,
    count: foundations.length,
    links: foundations.map(({ slug, icon, status }) => ({
      href: `/foundations/${slug}` as const,
      icon,
      status,
    })),
  },
  {
    id: "components",
    icon: BoxMinimalisticIcon,
    count: components.length + arcComponents.length,
    // UIArc's categories are ours and a few more, so both sets share them.
    folders: toFolders(arcCategories, [...components, ...arcComponents]),
  },
  {
    id: "micro-interactions",
    icon: MagicWandIcon,
    count: beuiComponents.length,
    links: toLinks(beuiComponents),
  },
  {
    id: "blocks",
    icon: Widget5Icon,
    count: arcBlocks.length,
    folders: toFolders(blockCategories, arcBlocks),
  },
]

/**
 * Where a group's pages are listed: All components showing just that group, or
 * the overview for the foundations.
 */
export function groupHref(id: NavGroupId) {
  return id === "foundations" ? "/#foundations" : `/components?show=${id}`
}

/** Everything that opens and closes, by id: the sections and their folders. */
export const navGroupIds = navSections.flatMap((section) => [
  section.id,
  ...(section.folders ?? []).map((folder) => folder.id),
])

/** The groups each page is in, by path: its section, and its folder if it has one. */
export const groupsOfPath: Record<string, NavGroupId[]> = Object.fromEntries(
  navSections.flatMap((section) => [
    ...(section.links ?? []).map((link) => [link.href, [section.id]]),
    ...(section.folders ?? []).flatMap((folder) =>
      folder.links.map((link) => [link.href, [section.id, folder.id]])
    ),
  ])
)
