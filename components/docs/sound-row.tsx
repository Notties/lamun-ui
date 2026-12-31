"use client"

import * as React from "react"
import { PlayIcon } from "@solar-icons/react/linear"

import { SoundProvider } from "@/components/beui/lib/sound"
import { sweep } from "@/components/docs/sound-sweep"
import type { SoundName } from "@/lib/interface-sounds"

/**
 * When a sound is heard, and its name. Pressing it plays the sound, even while
 * the interface's are off: it was asked for. The sounds are fetched with the
 * first press.
 */
function SoundRow({
  name,
  moment,
  label,
  icon,
}: {
  name: SoundName
  moment: string
  label: string
  /** The sound's own icon. It turns into a play button under the pointer. */
  icon: React.ReactNode
}) {
  const lit = React.useRef<HTMLSpanElement>(null)

  async function play() {
    const kit = await import("@/components/beui/sounds")
    const sound = kit[`${name}Sound`]
    sound.play()
    sweep(lit.current, sound.duration)
  }

  return (
    <SoundProvider enabled>
      <button
        type="button"
        // The interface has nothing to add to it.
        data-sound="off"
        aria-label={`${moment}: ${label}`}
        onClick={() => void play()}
        className="group/row relative flex h-8 w-full items-center gap-2.5 overflow-hidden rounded-sm px-2.5 text-sm transition-[background-color,scale] duration-(--press-dur) ease-smooth-out hover:bg-accent active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 pointer-coarse:h-10"
      >
        <span ref={lit} className="absolute inset-0 bg-primary/10 opacity-0" />
        <span className="relative grid size-4 shrink-0 place-items-center *:col-start-1 *:row-start-1 *:size-4 *:transition-opacity *:duration-(--press-dur)">
          <span className="group-hover/row:opacity-0 group-focus-visible/row:opacity-0 [&_svg]:size-4">{icon}</span>
          <PlayIcon className="text-primary opacity-0 group-hover/row:opacity-100 group-focus-visible/row:opacity-100" />
        </span>
        <span className="relative truncate text-foreground">{moment}</span>
        <span className="relative ml-auto shrink-0 font-mono text-xs text-muted-foreground">{name}</span>
      </button>
    </SoundProvider>
  )
}

export { SoundRow }
