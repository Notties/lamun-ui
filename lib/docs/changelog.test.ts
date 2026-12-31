import { describe, expect, test } from "bun:test"

import { releaseId, releases } from "@/lib/docs/changelog"
import { docLinks } from "@/lib/docs/registry"
import packageJson from "@/package.json"

const parts = (version: string) => version.split(".").map(Number)

/** Whether a version comes after another: 0.10.0 is after 0.9.0. */
function isAfter(version: string, other: string) {
  const [a, b] = [parts(version), parts(other)]
  const at = a.findIndex((part, i) => part !== b[i])
  return at >= 0 && a[at] > b[at]
}

describe("changelog", () => {
  test("starts with the version in package.json", () => {
    expect(releases[0].version).toBe(packageJson.version)
  })

  test("goes from the newest version to the first", () => {
    releases.slice(1).forEach((release, i) => {
      const newer = releases[i]
      expect(isAfter(newer.version, release.version), `${newer.version} over ${release.version}`).toBe(true)
      expect(newer.date >= release.date, `${newer.version} is dated before ${release.version}`).toBe(true)
    })
  })

  test("says what every version brought, on a real day", () => {
    for (const { version, date, changes } of releases) {
      expect(version).toMatch(/^\d+\.\d+\.\d+$/)
      expect(new Date(date).toISOString().slice(0, 10), version).toBe(date)
      expect(Object.values(changes).flat().length, version).toBeGreaterThan(0)
    }
  })

  test("leads only to pages that are still there", () => {
    const pages = docLinks.map((link) => link.href)
    for (const { version, pages: seen = [] } of releases) {
      expect(seen.filter((href) => !pages.includes(href)), version).toEqual([])
    }
  })

  test("gives every version a place of its own", () => {
    expect(new Set(releases.map(({ version }) => releaseId(version))).size).toBe(releases.length)
  })
})
