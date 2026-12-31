import { describe, expect, test } from "bun:test"

import { masonryLayout } from "@/lib/masonry"

describe("masonryLayout", () => {
  // Each item goes to the shortest column so far, in reading order, and sits
  // below the items before it in that column.
  test("stacks items in the shortest column", () => {
    // Column 0 ends at 110, column 1 at 100 after the third item: the fourth
    // goes under it.
    expect(masonryLayout({ heights: [100, 50, 30, 40], count: 2, gap: 10 })).toEqual({
      columns: [0, 1, 1, 1],
      tops: [0, 0, 60, 100],
      height: 140,
    })
  })

  // While an item changes height (a collapsible closing), the items keep
  // their columns and only the ones below it move.
  test("keeps the columns it is given", () => {
    expect(
      masonryLayout({ heights: [20, 50, 30, 40], count: 2, gap: 10, columns: [0, 1, 1, 0] })
    ).toEqual({
      columns: [0, 1, 1, 0],
      tops: [0, 0, 60, 30],
      height: 90,
    })
  })

  test("reassigns when the given columns don't fit", () => {
    expect(
      masonryLayout({ heights: [100, 50, 30], count: 1, gap: 10, columns: [0, 1, 1] }).columns
    ).toEqual([0, 0, 0])
    expect(
      masonryLayout({ heights: [100, 50, 30], count: 2, gap: 10, columns: [0, 1] }).columns
    ).toEqual([0, 1, 1])
  })

  test("is empty without items", () => {
    expect(masonryLayout({ heights: [], count: 3, gap: 10 })).toEqual({
      columns: [],
      tops: [],
      height: 0,
    })
  })
})
