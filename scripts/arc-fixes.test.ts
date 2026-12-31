import { expect, test } from "bun:test"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

import { edits, fixArc, states } from "./arc-fixes"
import { sounds } from "./arc-sounds"

const root = path.join(import.meta.dir, "../components/arc")
const files = new Map(
  [...new Bun.Glob("**/*.{css,tsx}").scanSync(root)].map((file) => [path.basename(file), file])
)
const read = (name: string) => readFileSync(path.join(root, files.get(name) ?? name), "utf8")

test("the stylesheets in the repository carry the states of arc-states.css", () => {
  expect(Object.keys(states).length).toBeGreaterThan(0)
  const stale = Object.entries(states).filter(
    ([name, css]) => !existsSync(path.join(root, files.get(name) ?? name)) || !read(name).endsWith(`\n${css}\n`)
  )
  expect(stale.map(([name]) => name)).toEqual([])
})

test("the edits are in the repository's files", () => {
  for (const [name, list] of [...Object.entries(edits), ...Object.entries(sounds)]) {
    for (const [, to] of list) {
      // Up to the first $1: what a pattern matched differs from place to place.
      expect(read(name)).toContain(to.replace("$1", "hover"))
    }
  }
})

test("a fix that no longer fits Arc's file fails instead of being skipped", () => {
  expect(() => fixArc("color-picker.tsx", "<div />")).toThrow("changed upstream")
  expect(() => fixArc("expanding-search.module.css", ".other {}")).toThrow("has no .")
  expect(fixArc("unrelated.module.css", ".a {}")).toBe(".a {}")
})
