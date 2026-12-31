import { describe, expect, test } from "bun:test"

import { sizeAt, sizing } from "@/lib/docs/foundations"

describe("sizeAt", () => {
  test("turns spacing units into px at a spacing base", () => {
    expect(sizeAt(7, 4.5)).toBe("31.5px")
    expect(sizeAt(7, 4)).toBe("28px")
    expect(sizeAt([7.5, 4.5], 4)).toBe("30 × 18px")
  })

  test("every sizing row has a class and units", () => {
    const controls = sizing.find((entry) => entry.name === "Controls")
    expect(controls).toMatchObject({ className: "h-9.5", units: 9.5, touch: 11 })
  })
})
