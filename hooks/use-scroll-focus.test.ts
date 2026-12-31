import { describe, expect, test } from "bun:test"

import { overflows } from "@/hooks/use-scroll-focus"

const box = (scrollWidth: number, clientWidth: number, scrollHeight = 100, clientHeight = 100) => ({
  scrollWidth,
  clientWidth,
  scrollHeight,
  clientHeight,
})

describe("overflows", () => {
  test("is true when the content is wider or taller than the box", () => {
    expect(overflows(box(640, 320))).toBe(true)
    expect(overflows(box(320, 320, 900, 448))).toBe(true)
  })

  test("is false when the content fits, allowing a pixel of rounding", () => {
    expect(overflows(box(320, 320))).toBe(false)
    expect(overflows(box(321, 320))).toBe(false)
  })
})
