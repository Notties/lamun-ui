import { waveSeconds } from "@/lib/docs/sound-waves"

/** How long what lit up stays lit after its sound. */
const FADE_MS = 300

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Uncovers an element from left to right for as long as its sound lasts, then fades it. */
export function sweep(element: Element | null, duration: number) {
  const ms = waveSeconds(duration) * 1000
  element?.animate(
    [
      { clipPath: reducedMotion() ? "inset(0)" : "inset(0 100% 0 0)", opacity: 1 },
      { clipPath: "inset(0)", opacity: 1, offset: ms / (ms + FADE_MS) },
      { clipPath: "inset(0)", opacity: 0 },
    ],
    { duration: ms + FADE_MS }
  )
}
