import arcApi from "@/lib/docs/arc-api.json"
import beuiApi from "@/lib/docs/beui-api.json"
import type { ArcEntry } from "@/lib/docs/arc-registry"
import { beuiAvoid } from "@/lib/docs/beui-registry"
import { examples } from "@/lib/docs/examples"
import type { ComponentApi } from "@/lib/docs/registry"

// What a component's page shows besides its entry in registry.ts or
// arc-registry.ts. Only the page reads this, so the menus stay light.

/** What `bun run sync:arc` keeps of a component's UIArc page. */
export type ArcDocs = {
  use: string[]
  avoid: string[]
  accessibility: string[]
  api: ComponentApi[]
}

export const arcDocs = arcApi as unknown as Record<string, ArcDocs | undefined>

/** The same for UIArc's and beUI's. beUI doesn't say when not to use one, so that's ours. */
export const vendoredDocs: Record<string, ArcDocs | undefined> = {
  ...arcDocs,
  ...Object.fromEntries(
    Object.entries(beuiApi as unknown as Record<string, Omit<ArcDocs, "avoid">>).map(([slug, docs]) => [
      slug,
      { ...docs, avoid: beuiAvoid[slug] ?? [] },
    ])
  ),
}

/** The first examples, from the registry, then the rest. */
export const demosOf = ({ slug, demos }: Pick<ArcEntry, "slug" | "demos">) => [
  ...demos,
  ...(examples[slug] ?? []),
]
