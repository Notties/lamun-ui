"use client"

import * as React from "react"
import { cn } from "cn"
import { useTranslations } from "next-intl"

import * as kit from "@/components/beui/sounds"
import { CopyButton } from "@/components/docs/code-block"
import { sweep } from "@/components/docs/sound-sweep"
import { Switch } from "@/components/ui/switch"
import { soundIcons } from "@/lib/docs/sound-icons"
import { drawWave, WAVE_BARS } from "@/lib/docs/sound-waves"
import type { DocSound } from "@/lib/docs/sounds"
import type { SoundName } from "@/lib/interface-sounds"
import { setSoundsOn, useSoundsOn } from "@/lib/sound-setting"

// The Sound page's cards. Heard here even while the interface's sounds are off:
// pressing one asks for it.

const soundOf = (name: SoundName) => kit[`${name}Sound`]

function SoundGallery({ sounds }: { sounds: DocSound[] }) {
  return (
    <kit.SoundProvider enabled>
      <ul className="grid grid-cols-2 gap-3 @3xl:grid-cols-3 @4xl:grid-cols-4">
        {sounds.map((sound) => (
          <SoundCard key={sound.name} {...sound} />
        ))}
      </ul>
    </kit.SoundProvider>
  )
}

const waves = new Map<SoundName, Promise<number[]>>()
let drawing: Promise<unknown> = Promise.resolve()

/** The bars of a sound, drawn once per visit and one after another, so the page never waits. */
function waveOf(name: SoundName) {
  const wave = waves.get(name) ?? drawing.then(() => drawWave(soundOf(name)))
  waves.set(name, wave)
  // Without it the card shows a flat line, and still plays.
  drawing = wave.catch(() => undefined)
  return wave
}

function SoundCard({ name, usage }: DocSound) {
  const t = useTranslations("sound")
  const [bars, setBars] = React.useState<number[]>()
  const { name: title, duration } = soundOf(name)
  const usageId = React.useId()
  const lit = React.useRef<SVGSVGElement>(null)
  const Icon = soundIcons[name]

  React.useEffect(() => {
    let gone = false
    waveOf(name).then(
      (drawn) => !gone && setBars(drawn),
      () => undefined
    )
    return () => {
      gone = true
    }
  }, [name])

  function play() {
    soundOf(name).play()
    sweep(lit.current, duration)
  }

  return (
    <li
      className="group/sound relative flex min-w-0 flex-col rounded-2xl bg-muted p-1.5 transition-[scale] duration-(--press-dur) ease-smooth-out has-[[data-play]:active]:scale-[0.98] motion-reduce:transition-none motion-reduce:has-[[data-play]:active]:scale-100"
    >
      <button
        type="button"
        data-play=""
        // The interface has nothing to add to it.
        data-sound="off"
        aria-label={t("play", { name: title })}
        aria-describedby={usageId}
        onClick={play}
        className="absolute inset-0 rounded-2xl"
      />
      <div className="pointer-events-none relative rounded-lg bg-card px-4 pt-6 pb-4 text-input transition-colors duration-(--press-dur) group-hover/sound:text-icon">
        <div className="relative">
          <Wave bars={bars} />
          <Wave ref={lit} bars={bars} className="absolute inset-0 text-primary opacity-0" />
        </div>
        <CopyButton
          value={`data-sound="${name}"`}
          label={t("copy", { code: `data-sound="${name}"` })}
          className="pointer-events-auto absolute top-1 right-1 opacity-0 transition-opacity group-hover/sound:opacity-100 focus-visible:opacity-100 pointer-coarse:hidden"
        />
      </div>
      <div className="pointer-events-none flex flex-col gap-0.5 px-2.5 pt-2.5 pb-1.5">
        <p className="flex items-center gap-2">
          <Icon className="size-4 shrink-0 text-icon" />
          <span className="truncate text-sm font-medium">{title}</span>
          <span className="ml-auto shrink-0 text-xs text-muted-foreground tabular-nums">
            {t("ms", { ms: Math.round(duration * 1000) })}
          </span>
        </p>
        <p id={usageId} className="text-xs text-muted-foreground">
          {usage}
        </p>
      </div>
    </li>
  )
}

const BAR = 3
const STEP = BAR * 2
const HEIGHT = 48
const WIDTH = WAVE_BARS * STEP - BAR

/** One line per bar. The round ends make a dot of one without a length. */
const lines = (bars: number[]) =>
  bars
    .map((level, i) => {
      const half = (level * (HEIGHT - BAR)) / 2
      return `M${i * STEP + BAR / 2} ${HEIGHT / 2 - half}v${Math.max(half * 2, 0.01)}`
    })
    .join("")

const FLAT = lines(Array<number>(WAVE_BARS).fill(0))

function Wave({ bars, className, ...props }: Omit<React.ComponentProps<"svg">, "children"> & { bars?: number[] }) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={BAR}
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("block w-full", className)}
      {...props}
    >
      <path d={FLAT} />
      <path
        d={bars ? lines(bars) : FLAT}
        className={cn(
          "origin-center transition-transform duration-(--text-reveal-dur,500ms) ease-smooth-out motion-reduce:transition-none",
          !bars && "scale-y-0"
        )}
      />
    </svg>
  )
}

/** Whether the interface is heard, on every page. */
function SoundSettings() {
  const t = useTranslations("sound")
  const on = useSoundsOn()
  const id = React.useId()

  return (
    <div className="pb-12">
      <div className="flex items-center gap-4 rounded-lg border bg-card p-4">
        <div className="min-w-0 flex-1">
          <label htmlFor={id} className="text-sm font-medium">
            {t("setting.title")}
          </label>
          <p id={`${id}-about`} className="text-xs text-muted-foreground">
            {t("setting.description")}
          </p>
        </div>
        <Switch id={id} aria-describedby={`${id}-about`} checked={on} onCheckedChange={setSoundsOn} />
      </div>
    </div>
  )
}

export { SoundGallery, SoundSettings }
