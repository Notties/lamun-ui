// The Changelog page: every version, newest first, with what it brought. The
// Thai is in messages/docs/th/pages/changelog.json, each text under its English.
//
// The first one is the version in package.json (changelog.test.ts checks), and
// what the sidebar shows.

export type ChangeKind = "new" | "changed" | "fixed" | "removed"

export type Release = {
  version: string
  /** The day it was finished, in Thailand: "2026-12-28". */
  date: string
  title: string
  summary: string
  changes: Partial<Record<ChangeKind, string[]>>
  /** The pages to see it on, by address. */
  pages?: string[]
}

/** The order the changes of a version are in. */
export const changeKinds: ChangeKind[] = ["new", "changed", "fixed", "removed"]

export const releases: Release[] = [
  {
    version: "0.2.0",
    date: "2026-12-31",
    title: "Easier to find and share",
    summary: "Search engines now know every page in both languages, and a shared link shows its page in the language it was copied in.",
    changes: {
      new: [
        "A picture in Thai beside links to the Thai pages",
        "A sitemap of every page in Thai and English, for search engines",
      ],
      changed: ["The overview and All components say more about themselves in search results and link previews"],
    },
    pages: ["/", "/components"],
  },
  {
    version: "0.1.0",
    date: "2026-12-31",
    title: "The first version",
    summary: "Everything starts here: the components, the theme they share and the pages that explain them, in Thai and English.",
    changes: {
      new: [
        "40 core components: shadcn/ui in a softer look, and 7 built here: Data Table, Date Picker, Filter Menu, Approval Route, Side Panel, Milestone Timeline and Icon Tile",
        "93 components and 14 blocks from UIArc, drawn with this theme and with Solar icons",
        "23 micro interactions and 49 sounds from beUI. Anyone can turn the sounds off",
        "A Theme page to try colors, grays, corners, spacing and fonts, then take the result with you as code or a DESIGN.md",
        "Thai and English side by side: Google Sans for both, and every page in both languages",
      ],
    },
    pages: ["/components", "/theme", "/components/data-table", "/components/date-picker", "/foundations/sound"],
  },
]

/** A version's place on the page: "0.11.0" → "v0-11-0". */
export function releaseId(version: string) {
  return `v${version.replaceAll(".", "-")}`
}

export const changelogTexts = releases.flatMap(({ title, summary, changes }) => [
  title,
  summary,
  ...changeKinds.flatMap((kind) => changes[kind] ?? []),
])
