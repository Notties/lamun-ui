"use client"

import * as React from "react"

// Whether things should keep still: their computer says so, or the page does
// for them, with `data-motion="less"` on <html>. app/globals.css stills what
// CSS moves; this is for what a script moves.

const QUERY = "(prefers-reduced-motion: reduce)"
const listeners = new Set<() => void>()
let watching: MutationObserver | undefined

const asked = () => window.matchMedia(QUERY).matches

/** At this moment. Only for effects and handlers: the server can't know. */
export const lessMotion = () => document.documentElement.dataset.motion === "less" || asked()

function subscribe(listener: () => void) {
  const query = window.matchMedia(QUERY)
  query.addEventListener("change", listener)
  listeners.add(listener)
  if (!watching) {
    watching = new MutationObserver(() => listeners.forEach((tell) => tell()))
    watching.observe(document.documentElement, { attributeFilter: ["data-motion"] })
  }
  return () => {
    query.removeEventListener("change", listener)
    listeners.delete(listener)
    if (listeners.size > 0) return
    watching?.disconnect()
    watching = undefined
  }
}

/** The same, and it changes along. Motion's own `useReducedMotion` only knows what the computer says. */
export const useLessMotion = () => React.useSyncExternalStore(subscribe, lessMotion, () => false)

/** Whether their computer asked for it, whatever they picked here. */
export const useStillDevice = () => React.useSyncExternalStore(subscribe, asked, () => false)
