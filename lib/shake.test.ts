import { describe, expect, test } from "bun:test"

import { parseDuration, shakeKeyframes } from "@/lib/shake"

describe("parseDuration", () => {
  // The CSS minifier rewrites 80ms as .08s, so the unit matters.
  test("reads ms and s", () => {
    expect(parseDuration("80ms", 0)).toBe(80)
    expect(parseDuration(" .08s", 0)).toBe(80)
    expect(parseDuration("0.28s", 0)).toBe(280)
    expect(parseDuration("1s", 0)).toBe(1000)
  })

  test("falls back when the value is missing or unreadable", () => {
    expect(parseDuration("", 60)).toBe(60)
    expect(parseDuration("fast", 60)).toBe(60)
  })
})

const ease = "cubic-bezier(0.22, 1, 0.36, 1)"

describe("shakeKeyframes", () => {
  // transitions.dev's error shake: two 80ms swings, then two 60ms legs back
  // to rest (A, A, B, B = 280ms), each leg on its own curve.
  test("swings right, left, overshoots and settles over 2A + 2B", () => {
    const { keyframes, duration } = shakeKeyframes({
      distance: 6,
      overshoot: 4,
      swing: 80,
      settle: 60,
      ease,
    })

    expect(duration).toBe(280)
    expect(keyframes.map((frame) => frame.transform)).toEqual([
      "translateX(0px)",
      "translateX(6px)",
      "translateX(-6px)",
      "translateX(4px)",
      "translateX(0px)",
    ])
    expect(keyframes.map((frame) => Number(frame.offset.toFixed(4)))).toEqual([
      0, 0.2857, 0.5714, 0.7857, 1,
    ])
    expect(keyframes.slice(0, -1).every((frame) => frame.easing === ease)).toBe(true)
  })

  // The stops are cumulative leg durations, so they follow the timing
  // instead of being baked for 80/60.
  test("places the stops from the leg durations", () => {
    const { keyframes, duration } = shakeKeyframes({
      distance: 6,
      overshoot: 4,
      swing: 100,
      settle: 50,
      ease,
    })

    expect(duration).toBe(300)
    expect(keyframes.map((frame) => Number(frame.offset.toFixed(4)))).toEqual([
      0, 0.3333, 0.6667, 0.8333, 1,
    ])
  })
})
