import { describe, expect, test } from "bun:test"

import { barsOf } from "@/lib/docs/sound-waves"

describe("a sound's wave", () => {
  test("has its loudest bar at 1, whichever way the sound swings", () => {
    const bars = barsOf(Float32Array.from([0.1, 0.1, -0.4, 0.4, 0, 0, 0, 0]), 4)
    expect(bars[1]).toBe(1)
    expect(bars[0]).toBeCloseTo(0.25 ** 0.6)
    expect(bars.slice(2)).toEqual([0, 0])
  })

  test("is flat for silence", () => {
    expect(barsOf(new Float32Array(8), 4)).toEqual([0, 0, 0, 0])
  })
})
