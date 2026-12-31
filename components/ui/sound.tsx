"use client"

import * as React from "react"

import { MuteToggle } from "@/components/beui/mute-toggle"
import { retainAudioContext } from "@/components/beui/lib/audio-context"
import {
  SoundProvider as BeuiSoundProvider,
  useSound,
  useSoundSettings,
} from "@/components/beui/lib/sound"
import {
  AGAIN,
  ANSWERS,
  CHECKED,
  CHOICES,
  CHOSEN,
  COASTS,
  DIALOG,
  LEADS,
  LOOKS,
  OPENS,
  PICKED,
  PRESSED,
  SORTED,
  soundOfChange,
  soundOfInput,
  soundOfPick,
  soundOfState,
  soundOfToast,
  STEPS,
  UNFOLDS,
  USES,
  type ControlState,
  type SoundName,
} from "@/lib/interface-sounds"
import { setSoundsOn, useSoundsOn } from "@/lib/sound-setting"
import type { ToastEntry } from "@/lib/toast-store"

// The sounds are beUI's (MIT, beui.dev), made in the browser as they play.
// Which control plays which is decided here, in one place, so the components
// themselves stay as they are and work in a server component.

type Kit = typeof import("@/components/beui/sounds")

let kit: Kit | null = null
const last = { name: "", at: 0 }

/** Plays a sound by its name, once they're here. The provider decides whether it's heard. */
function play(name: string) {
  const sound = kit?.[`${name as SoundName}Sound`]
  const now = performance.now()
  // `data-sound` is only text, so it can be anything.
  if (!sound?.play || (last.name === name && now - last.at < AGAIN)) return
  Object.assign(last, { name, at: now })
  sound.play()
}

function stateOf(target: Element): ControlState {
  return {
    checked: target.closest(CHECKED)?.getAttribute("aria-checked") ?? null,
    picked: target.closest(CHOICES)?.querySelector(CHOSEN) ?? null,
    expanded: target.closest(OPENS)?.getAttribute("aria-expanded") ?? null,
    pressed: target.closest(PRESSED)?.getAttribute("aria-pressed") ?? null,
    unfolded: target.closest(UNFOLDS)?.getAttribute("aria-expanded") ?? null,
    sort: target.closest(SORTED)?.getAttribute("aria-sort") ?? null,
    dialogs: document.querySelectorAll(DIALOG).length,
    current: target.closest(LEADS)?.getAttribute("aria-current") ?? null,
  }
}

/** Its own sound, or that of what it's in: <Button data-sound="send">, <Tabs data-sound="off">. */
const ownSound = (target: Element) => target.closest<HTMLElement>("[data-sound]")?.dataset.sound

/** Plays along with what people do anywhere on the page, while sounds are on. */
function InterfaceSounds() {
  const { enabled } = useSoundSettings()
  const wasOn = React.useRef<boolean>(null)

  React.useEffect(() => {
    // Turned on just now, not on since the page opened: let them hear how loud it is.
    const greet = enabled && wasOn.current === false
    wasOn.current = enabled
    if (!enabled) return
    let gone = false
    const release = retainAudioContext()
    // They're only fetched for somebody who wants to hear them. A page that opens
    // starts out as on, like the server, and has read the choice a moment later.
    const fetching = setTimeout(async () => {
      kit = await import("@/components/beui/sounds")
      if (greet && !gone) play("toggleOn")
    })
    return () => {
      gone = true
      clearTimeout(fetching)
      release()
    }
  }, [enabled])

  React.useEffect(() => {
    if (!enabled) return
    const stop = new AbortController()
    const options = { capture: true, signal: stop.signal }
    /** The option the pointer was just let go on. */
    let released: Element | null = null
    /** Whether a pointer is down, and when anything was last used: values only tick by hand. */
    let held = false
    let usedAt = -Infinity
    /** What was just used, until it's known whether it changed. */
    let pending: { target: Element; before: ControlState; since: number; timer?: ReturnType<typeof setTimeout> } | null = null

    function onUse(event: Event) {
      const target = event.target
      if (!(target instanceof Element)) return
      if (event instanceof KeyboardEvent && !USES.test(event.key)) {
        // Typed into, a value isn't turned step by step.
        usedAt = -Infinity
        return
      }
      held = event.type === "pointerdown"
      usedAt = performance.now()

      const own = ownSound(target)
      if (own !== undefined) {
        const pressed = event.type === "click" && !target.closest(':disabled, [aria-disabled="true"]')
        if (own !== "off" && pressed) play(own)
        return
      }

      const chosen =
        event.type === "pointerup" || event.type === "click" ||
        (event instanceof KeyboardEvent && (event.key === "Enter" || event.key === " "))
      const item = chosen && target.closest(PICKED)
      if (item) {
        // A select closes before the click comes, a menu after it.
        if (event.type !== "click" || released !== target) {
          play(soundOfPick(item.getAttribute("role"), item.getAttribute("aria-checked")))
        }
        released = event.type === "pointerup" ? target : null
        return
      }

      // Only what really changed is heard: not a tab that was open already, nor a
      // switch that stayed as it was. Radix moves the focus, and the tab with it,
      // a moment after an arrow key.
      // A click is three events. They count as one, however busy the page is.
      const same = pending?.target === target ? pending : null
      clearTimeout(same?.timer)
      const role = target.closest(CHECKED)?.getAttribute("role") ?? null
      const use: NonNullable<typeof pending> = { target, before: same?.before ?? stateOf(target), since: same?.since ?? usedAt }
      const look = (turn: number) => {
        const sound = soundOfChange(role, use.before, stateOf(target))
        // One sound is enough: "Saved" says more than the dialog that closed with it.
        const heard = last.at >= use.since
        if (sound && !heard) play(sound)
        if (sound || heard || turn + 1 === LOOKS.length) {
          if (pending === use) pending = null
        } else {
          use.timer = setTimeout(look, LOOKS[turn + 1] - LOOKS[turn], turn + 1)
        }
      }
      use.timer = setTimeout(look, LOOKS[0], 0)
      pending = use
    }

    /** The browser's own inputs, files picked from the computer among them. */
    function onChange({ target }: Event) {
      if (!(target instanceof HTMLInputElement) || ownSound(target) !== undefined) return
      const { type, checked, files } = target
      const sound = files?.length ? "drop" : soundOfInput({ type, role: target.getAttribute("role"), checked })
      if (sound) play(sound)
    }

    /** Files let go over something that takes them. */
    function onDrop(event: DragEvent) {
      const { target, dataTransfer } = event
      if (!dataTransfer?.files.length || !(target instanceof Element) || ownSound(target) === "off") return
      setTimeout(() => event.defaultPrevented && play("drop"))
    }

    const states = new MutationObserver((changes) => {
      for (const { target, attributeName } of changes) {
        if (!(target instanceof Element)) continue
        const own = ownSound(target)
        if (own === "off") continue
        if (attributeName === "data-sound-state") {
          const sound = soundOfState(target.getAttribute(attributeName))
          if (sound) play(sound)
        } else if (attributeName === "data-invalid") {
          if (target.getAttribute(attributeName) === "true" && performance.now() - usedAt < ANSWERS) play("error")
        } else if (target.matches(STEPS) && (held || performance.now() - usedAt < COASTS)) {
          usedAt = performance.now()
          play(own ?? "tick")
        }
      }
    })
    states.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-sound-state", "data-invalid", "aria-valuenow"],
    })

    for (const type of ["pointerdown", "pointerup", "pointercancel", "click", "keydown", "contextmenu"]) {
      document.addEventListener(type, onUse, options)
    }
    document.addEventListener("change", onChange, options)
    document.addEventListener("drop", onDrop, options)
    return () => {
      stop.abort()
      states.disconnect()
    }
  }, [enabled])

  return null
}

/**
 * Lets the interface be heard. Put it once around the app, in the layout.
 * Without `enabled` it goes by what the person picked with `SoundToggle`,
 * which is on until they turn it off.
 */
function SoundProvider({
  enabled,
  volume,
  children,
}: {
  /** Decides for everyone, whatever they picked. */
  enabled?: boolean
  /** From 0 to 1, for every sound. */
  volume?: number
  children: React.ReactNode
}) {
  const picked = useSoundsOn()

  return (
    <BeuiSoundProvider enabled={enabled ?? picked} volume={volume}>
      {children}
      <InterfaceSounds />
    </BeuiSoundProvider>
  )
}

/** Turns the sounds of the interface on and off, and remembers it in this browser. */
function SoundToggle({
  label = "Mute",
  ...props
}: Omit<React.ComponentProps<typeof MuteToggle>, "muted" | "defaultMuted" | "onMutedChange" | "labels" | "sound"> & {
  /** What a screen reader calls it. It's pressed while sounds are off. */
  label?: string
}) {
  const on = useSoundsOn()

  return <MuteToggle muted={!on} onMutedChange={(muted) => setSoundsOn(!muted)} labels={{ mute: label }} sound={false} {...props} />
}

/** Plays each toast once as it comes in, and again when it turns into something else. For `Toaster`. */
function useToastSounds(toasts: ToastEntry[]) {
  const { enabled } = useSoundSettings()
  const heard = React.useRef(new Map<string, number>())

  React.useEffect(() => {
    const before = heard.current
    heard.current = new Map(toasts.map(({ id, version }) => [id, version]))
    // The newest is first, and one sound is enough for several at once.
    const fresh = toasts.find(({ id, version }) => before.get(id) !== version)
    const sound = fresh && soundOfToast(fresh.kind, fresh.undo)
    if (sound && enabled) play(sound)
  }, [toasts, enabled])
}

export { SoundProvider, SoundToggle, useSound, useToastSounds }
