import { describe, expect, test } from "bun:test"

import {
  parseGroupIds,
  parseSidebarState,
  scrollTopToReveal,
} from "@/components/docs/sidebar-state"

describe("parseSidebarState", () => {
  test("only a stored 'closed' closes the sidebar", () => {
    expect(parseSidebarState("closed")).toBe(false)
    expect(parseSidebarState("open")).toBe(true)
    expect(parseSidebarState(null)).toBe(true)
    expect(parseSidebarState("anything else")).toBe(true)
  })
})

describe("parseGroupIds", () => {
  test("reads a JSON list of group ids", () => {
    expect(parseGroupIds('["inputs","overlays"]')).toEqual(["inputs", "overlays"])
    expect(parseGroupIds(null)).toEqual([])
  })

  test("ignores anything that is not a plain id", () => {
    expect(parseGroupIds("not json")).toEqual([])
    expect(parseGroupIds('{"inputs":true}')).toEqual([])
    expect(parseGroupIds('["inputs","x\\"]{}<style>",3]')).toEqual(["inputs"])
  })
})

describe("scrollTopToReveal", () => {
  // A 400px tall view starting 100px down the page.
  const view = { top: 100, bottom: 500, scrollTop: 0 }

  test("leaves a visible row alone", () => {
    expect(scrollTopToReveal(view, { top: 120, bottom: 150 })).toBeNull()
  })

  test("centres a row below the view", () => {
    expect(scrollTopToReveal(view, { top: 900, bottom: 930 })).toBe(615)
  })

  test("centres a row above the view, never past the top", () => {
    expect(scrollTopToReveal({ ...view, scrollTop: 300 }, { top: 40, bottom: 70 })).toBe(55)
    expect(scrollTopToReveal({ ...view, scrollTop: 50 }, { top: 40, bottom: 70 })).toBe(0)
  })
})
