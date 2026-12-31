import { existsSync, readFileSync } from "node:fs"
import path from "node:path"
import { describe, expect, test } from "bun:test"

import { arcBlocks, arcComponents } from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import { examples } from "@/lib/docs/examples"
import { components } from "@/lib/docs/registry"
import { sectionId } from "@/lib/docs/sections"
import { arcStyles, stylesFile } from "@/scripts/arc-styles"

const root = path.join(import.meta.dir, "..", "..")
const pages = [...components, ...arcComponents, ...beuiComponents, ...arcBlocks]

describe("examples", () => {
  test("belong to a page and have a file", () => {
    const slugs = new Set(pages.map((page) => page.slug))
    for (const [slug, demos] of Object.entries(examples)) {
      expect(slugs.has(slug), slug).toBe(true)
      for (const { name } of demos) {
        expect(existsSync(path.join(root, "components/demos", `${name}.tsx`)), name).toBe(true)
      }
    }
  })

  test("are of files that are there", () => {
    for (const { name } of pages.flatMap((page) => page.demos)) {
      expect(existsSync(path.join(root, "components/demos", `${name}.tsx`)), name).toBe(true)
    }
  })

  test("have the styles of every component with the page", () => {
    // Another one goes in with: bun scripts/arc-styles.ts
    expect(readFileSync(stylesFile, "utf8").replaceAll("\r\n", "\n")).toBe(arcStyles())
  })

  test("have a section of their own on the page", () => {
    // Sections the page itself adds.
    const taken = ["anatomy", "notes", "api-reference", "accessibility", "when-to-use", "when-not-to-use"]
    for (const { slug, demos } of pages) {
      const ids = [...demos, ...(examples[slug] ?? [])].map((demo) => sectionId(demo.title))
      expect(new Set([...taken, ...ids]).size, slug).toBe(taken.length + ids.length)
    }
  })
})
