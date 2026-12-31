"use client"

import * as React from "react"

// Whether this person wants to hear the interface, kept in the browser. On
// until they turn it off. Nothing sounds when a page opens: a browser stays
// silent until something on it is used.

const KEY = "design-system-sounds"
const listeners = new Set<() => void>()
/** For a browser that keeps nothing, such as a private window. */
let unsaved = true

/** Whether sounds are on in this browser. Only for effects: the server can't know. */
export function soundsOn() {
  try {
    return localStorage.getItem(KEY) !== "off"
  } catch {
    return unsaved
  }
}

export function setSoundsOn(on: boolean) {
  unsaved = on
  try {
    localStorage.setItem(KEY, on ? "on" : "off")
  } catch {
    // It still holds for this visit.
  }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

/** Whether sounds are on. Always on on the server, as for whoever hasn't chosen. */
export const useSoundsOn = () => React.useSyncExternalStore(subscribe, soundsOn, () => true)
