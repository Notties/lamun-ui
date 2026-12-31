import { existsSync } from "node:fs"
import path from "node:path"
import { describe, expect, test } from "bun:test"

import arcApi from "@/lib/docs/arc-api.json"
import beuiApi from "@/lib/docs/beui-api.json"
import { arcBlocks, arcComponents, getArcComponent } from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import { catalog, catalogView } from "@/lib/docs/catalog"
import { parseGroupIds } from "@/components/docs/sidebar-state"
import {
  groupHref,
  groupsOfPath,
  navGroupIds,
  navLinks,
  navSections,
  type NavGroupId,
} from "@/lib/docs/nav"
import { components, docLinks, getComponent } from "@/lib/docs/registry"

const root = path.join(import.meta.dir, "..", "..")

describe("catalog", () => {
  test("holds every component, interaction and block once", () => {
    expect(catalog).toHaveLength(
      components.length + arcComponents.length + beuiComponents.length + arcBlocks.length
    )
    expect(new Set(catalog.map((entry) => entry.href)).size).toBe(catalog.length)
  })

  test("is alphabetical within a kind", () => {
    for (const kind of ["components", "blocks"]) {
      const names = catalog.filter((entry) => entry.kind === kind).map((entry) => entry.title ?? "")
      expect(names).toEqual(names.toSorted((a, b) => a.localeCompare(b, "en")))
    }
  })
})

describe("UIArc entries", () => {
  test("point at a file, a demo and the docs of a synced component", () => {
    for (const { slug, source, demos } of [...arcComponents, ...arcBlocks]) {
      expect(existsSync(path.join(root, source)), source).toBe(true)
      expect(existsSync(path.join(root, "components/demos", `${demos[0].name}.tsx`)), slug).toBe(true)
      expect(slug in arcApi, slug).toBe(true)
    }
  })

  test("leave no synced component out", () => {
    const listed = [...arcComponents, ...arcBlocks].map((entry) => entry.slug)
    expect(listed.toSorted()).toEqual(Object.keys(arcApi).toSorted())
  })
})

describe("beUI entries", () => {
  test("point at a file, a demo and the docs of a synced interaction", () => {
    for (const { slug, source, demos } of beuiComponents) {
      expect(existsSync(path.join(root, source)), source).toBe(true)
      expect(existsSync(path.join(root, "components/demos", `${demos[0].name}.tsx`)), slug).toBe(true)
      expect(slug in beuiApi, slug).toBe(true)
    }
  })

  test("leave no synced interaction out", () => {
    expect(beuiComponents.map((entry) => entry.slug).toSorted()).toEqual(Object.keys(beuiApi).toSorted())
  })

  test("don't share a page with another component", () => {
    expect(beuiComponents.filter(({ slug }) => getComponent(slug) || getArcComponent(slug))).toEqual([])
  })
})

describe("navigation", () => {
  const links = [
    ...navLinks,
    ...navSections.flatMap((section) => [
      ...(section.links ?? []),
      ...(section.folders ?? []).flatMap((folder) => folder.links),
    ]),
  ]

  test("groups pages by foundation, component, interaction and block", () => {
    expect(navSections.map((section) => section.id)).toEqual([
      "foundations", "components", "micro-interactions", "blocks",
    ])
    expect(groupsOfPath["/components/button"]).toEqual(["components", "inputs"])
    expect(groupsOfPath["/components/like-button"]).toEqual(["micro-interactions"])
    expect(groupsOfPath["/components/faq-section"]).toEqual(["blocks", "marketing"])
    expect(groupsOfPath["/theme"]).toBeUndefined()
  })

  test("no two groups share an id, and every id can be stored", () => {
    expect(new Set(navGroupIds).size).toBe(navGroupIds.length)
    expect(parseGroupIds(JSON.stringify(navGroupIds))).toEqual(navGroupIds)
  })

  test("a breadcrumb leads to its group on All components", () => {
    const view = (id: NavGroupId) => catalogView(groupHref(id).split("show=")[1] ?? null)
    expect(view("micro-interactions")).toEqual({ kind: "micro-interactions" })
    expect(view("blocks")).toEqual({ kind: "blocks" })
    expect(view("foundations")).toEqual({ kind: "all" })
    for (const section of navSections) {
      for (const folder of section.folders ?? []) {
        const { kind, group } = view(folder.id)
        expect<string>(kind).toBe(section.id)
        expect(group).toBe(folder.id)
        expect(catalog.filter((entry) => entry.group === group)).toHaveLength(folder.links.length)
      }
    }
    expect(catalogView("nothing")).toEqual({ kind: "all" })
  })

  test("a section counts the pages it holds", () => {
    for (const section of navSections) {
      const folders = section.folders ?? []
      const pages = [...(section.links ?? []), ...folders.flatMap((folder) => folder.links)]
      expect(section.count).toBe(pages.length)
    }
  })

  test("the sidebar and search reach the same pages, each once", () => {
    expect(links.map((link) => link.href).toSorted()).toEqual(
      docLinks.map((link) => link.href).toSorted()
    )
  })
})
