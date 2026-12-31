import type { Sound } from "@/components/beui/sounds/engine"

// The shape of each sound, for the cards of the Sound page. The browser makes
// the sounds, so there's no file to read it from: they're played once into
// memory, unheard, and measured.

export const WAVE_BARS = 32
const SAMPLE_RATE = 22050

/**
 * What the width of a sound's wave stands for: some more than the sound, so it
 * can be seen to end, and no less than a fifth of a second, so a tick stays
 * shorter than a tap.
 */
export const waveSeconds = (duration: number) => Math.min(0.7, Math.max(0.2, duration * 1.6))

/**
 * How loud each bar is, from 0 to 1, with the loudest at 1. It goes by the
 * power in it, not the peak: most of these start with a click so short that it
 * would leave the rest of the sound flat.
 */
export function barsOf(samples: Float32Array, count = WAVE_BARS): number[] {
  const width = samples.length / count
  const levels = Array.from({ length: count }, (_, bar) => {
    const part = samples.subarray(Math.floor(bar * width), Math.floor((bar + 1) * width))
    return Math.sqrt(part.reduce((sum, sample) => sum + sample * sample, 0) / part.length)
  })
  const loudest = Math.max(...levels)
  // The curve lifts the quiet end to where it can be seen.
  return levels.map((level) => (loudest > 0 ? (level / loudest) ** 0.6 : 0))
}

/** A sound's bars. A few milliseconds each, and mostly off the main thread. */
export async function drawWave(sound: Sound): Promise<number[]> {
  const context = new OfflineAudioContext(1, Math.ceil(waveSeconds(sound.duration) * SAMPLE_RATE), SAMPLE_RATE)
  sound.render({ context, destination: context.destination, when: 0, volume: 1, pitch: 1 })
  return barsOf((await context.startRendering()).getChannelData(0))
}
