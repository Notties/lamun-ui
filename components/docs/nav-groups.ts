"use client"

import * as React from "react"

import {
  DEFAULT_OPEN_GROUPS,
  parseGroupIds,
  SIDEBAR_GROUPS_KEY,
} from "@/components/docs/sidebar-state"
import { navGroupIds } from "@/lib/docs/nav"

// Which navigation groups (sections and their folders) are open, remembered in
// this browser. The snapshot is the stored JSON string, a stable value for
// useSyncExternalStore.

const listeners = new Set<() => void>()

// Every group is open in the prerendered page, so its links are there without
// JavaScript; the pre-paint style (sidebar-script.tsx) hides the closed ones.
const ALL_OPEN = JSON.stringify(navGroupIds)

// Set once a group is toggled on this page, so toggling still works when
// storage is unavailable (private mode).
let current: string | null = null

export function readStoredGroups() {
  if (current !== null) {
    return current
  }
  try {
    return localStorage.getItem(SIDEBAR_GROUPS_KEY) ?? DEFAULT_OPEN_GROUPS
  } catch {
    return DEFAULT_OPEN_GROUPS
  }
}

function subscribe(listener: () => void) {
  // Another tab changed the groups: read storage again.
  const onStorage = (event: StorageEvent) => {
    if (event.key === SIDEBAR_GROUPS_KEY) {
      current = null
      listener()
    }
  }
  listeners.add(listener)
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

/** Ids of the open groups; all of them while prerendering. */
export function useOpenGroups() {
  const stored = React.useSyncExternalStore(subscribe, readStoredGroups, () => ALL_OPEN)
  return React.useMemo(() => parseGroupIds(stored), [stored])
}

export function setGroupOpen(id: string, open: boolean) {
  const others = parseGroupIds(readStoredGroups()).filter((other) => other !== id)
  current = JSON.stringify(open ? [...others, id] : others)
  try {
    localStorage.setItem(SIDEBAR_GROUPS_KEY, current)
  } catch {
    // Storage can be unavailable; the change still applies on this page.
  }
  for (const listener of listeners) {
    listener()
  }
}
