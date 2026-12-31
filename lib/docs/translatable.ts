import { arcBlocks, arcComponents, type ArcEntry } from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import { changelogTexts } from "@/lib/docs/changelog"
import { demosOf, vendoredDocs } from "@/lib/docs/component-docs"
import { layoutGuide } from "@/lib/docs/design-guides"
import { shadows, sizing, typeScale } from "@/lib/docs/foundations"
import { motionRecipes, motionTokens } from "@/lib/docs/motion"
import { components, type ComponentEntry } from "@/lib/docs/registry"
import { soundGroups, soundRules } from "@/lib/docs/sounds"

// The English texts that messages/docs/<language>/ translates, by file. For the
// test that finds the missing ones; the pages ask for each text as they show it
// (docs-text.ts).

function componentTexts(entry: ComponentEntry | ArcEntry) {
  const docs = vendoredDocs[entry.slug]
  const own: Partial<ComponentEntry> = "source" in entry ? {} : entry
  const parts = [...(own.api ?? []), ...(docs?.api ?? [])]

  return [
    entry.description,
    ...demosOf(entry).flatMap(({ title, description }) => [title, description]),
    ...(own.notes ?? []),
    ...(docs ? [...docs.use, ...docs.avoid, ...docs.accessibility] : []),
    ...parts.flatMap((part) => [part.description, ...part.props.map((prop) => prop[3])]),
  ]
}

const foundationTexts = {
  typography: typeScale.flatMap(({ name, usage }) => [name, usage]),
  "radius-and-shadows": [
    ...shadows.map(({ usage }) => usage),
    ...sizing.flatMap(({ name, usage }) => [name, usage]),
  ],
  motion: [
    ...motionTokens.flatMap(({ heading, tokens }) => [heading, ...tokens.map(({ usage }) => usage)]),
    ...motionRecipes.flatMap(({ name, summary }) => [name, summary]),
    ...(layoutGuide.find((section) => section.heading === "Motion")?.items ?? []),
  ],
  sound: [
    ...soundGroups.flatMap(({ heading, sounds }) => [heading, ...sounds.map(({ usage }) => usage)]),
    ...soundRules,
  ],
}

const files: [file: string, texts: (string | undefined)[]][] = [
  ...[...components, ...arcComponents, ...arcBlocks, ...beuiComponents].map(
    (entry): [string, (string | undefined)[]] => [`components/${entry.slug}`, componentTexts(entry)]
  ),
  ...Object.entries(foundationTexts).map(
    ([slug, texts]): [string, string[]] => [`foundations/${slug}`, texts]
  ),
  ["pages/changelog", changelogTexts],
]

/** Each file's texts, once each: "components/button" → ["Actions in four sizes…", …]. */
export const translatable: Record<string, string[]> = Object.fromEntries(
  files.map(([file, texts]) => [
    file,
    [...new Set(texts.filter((text): text is string => Boolean(text)))],
  ])
)
