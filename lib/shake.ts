// transitions.dev's error state shake (12-error-state-shake): a swing right,
// a swing left, an overshoot and a settle, each leg on its own curve. The
// recipe bakes the stops for 80/60ms legs; here they follow the leg durations.

export type ShakeTiming = {
  /** How far the two swings travel, in px (--shake-distance). */
  distance: number
  /** The overshoot on the way back, in px (--shake-overshoot). */
  overshoot: number
  /** Each of the two swings, in ms (--shake-dur-a). */
  swing: number
  /** Each of the two legs back to rest, in ms (--shake-dur-b). */
  settle: number
  /** The curve every leg follows (--shake-ease). */
  ease: string
}

export function shakeKeyframes({ distance, overshoot, swing, settle, ease }: ShakeTiming) {
  const duration = swing * 2 + settle * 2
  const stops: [at: number, x: number][] = [
    [0, 0],
    [swing, distance],
    [swing * 2, -distance],
    [swing * 2 + settle, overshoot],
    [duration, 0],
  ]

  return {
    duration,
    keyframes: stops.map(([at, x], index) => ({
      offset: at / duration,
      transform: `translateX(${x}px)`,
      // A keyframe's easing runs to the next one; the last has none.
      ...(index < stops.length - 1 ? { easing: ease } : {}),
    })),
  }
}

/**
 * A CSS duration in ms. The CSS minifier rewrites 80ms as .08s, so a token
 * read with getComputedStyle can come back in either unit.
 */
export function parseDuration(value: string, fallback: number) {
  const match = value.trim().match(/^(-?[\d.]+)(ms|s)$/)
  if (!match) {
    return fallback
  }
  const amount = Number(match[1])
  if (!Number.isFinite(amount)) {
    return fallback
  }
  return match[2] === "s" ? Math.round(amount * 1000) : amount
}
