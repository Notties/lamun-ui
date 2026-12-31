import { describe, expect, test } from "bun:test"

import { activeSection, sectionId } from "@/lib/docs/sections"

describe("sectionId", () => {
  test("lowercases words and joins them with dashes", () => {
    expect(sectionId("API reference")).toBe("api-reference")
    expect(sectionId("Workspace and account menus")).toBe(
      "workspace-and-account-menus"
    )
  })

  test("drops punctuation at the ends and collapses it inside", () => {
    expect(sectionId("DESIGN.md")).toBe("design-md")
    expect(sectionId("Radius & shadows")).toBe("radius-shadows")
    expect(sectionId("  Notes!  ")).toBe("notes")
  })

  test("keeps digits", () => {
    expect(sectionId("Step 2")).toBe("step-2")
  })

  test("falls back to section when nothing is left", () => {
    expect(sectionId("บันทึก")).toBe("section")
  })
})

describe("activeSection", () => {
  const line = 96

  test("is -1 without sections", () => {
    expect(activeSection([], line, false)).toBe(-1)
  })

  test("is the first section before any has passed the line", () => {
    expect(activeSection([200, 900, 1600], line, false)).toBe(0)
  })

  test("is the last section whose top has passed the line", () => {
    expect(activeSection([-400, 40, 700], line, false)).toBe(1)
    expect(activeSection([-900, -300, 96], line, false)).toBe(2)
  })

  test("is the last section at the bottom of the page", () => {
    expect(activeSection([-900, 40, 500], line, true)).toBe(2)
  })
})
