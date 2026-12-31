"use client"

import * as React from "react"

import { parseSidebarState, SIDEBAR_STORAGE_KEY } from "@/components/docs/sidebar-state"
import { SidebarProvider } from "@/components/ui/sidebar"

const listeners = new Set<() => void>()

// Set once the sidebar is toggled on this page, so the state still works when
// storage is unavailable (private mode).
let current: boolean | null = null

function readOpen() {
  if (current !== null) {
    return current
  }
  try {
    return parseSidebarState(localStorage.getItem(SIDEBAR_STORAGE_KEY))
  } catch {
    return true
  }
}

function saveOpen(open: boolean) {
  current = open
  try {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, open ? "open" : "closed")
  } catch {
    // Storage can be unavailable; the state still applies on this page.
  }
  for (const listener of listeners) {
    listener()
  }
}

function subscribe(listener: () => void) {
  // Another tab toggled the sidebar: read the stored value again.
  const onStorage = (event: StorageEvent) => {
    if (event.key === SIDEBAR_STORAGE_KEY) {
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

// The docs sidebar: its open or closed state is remembered in this browser,
// and while it is closed, hovering the trigger shows it over the whole page.
function DocsSidebarProvider({ children }: { children: React.ReactNode }) {
  const open = React.useSyncExternalStore(subscribe, readOpen, () => true)

  // The pre-paint script's mark has done its job once React shows the same
  // closed state.
  React.useEffect(() => {
    if (!open && document.documentElement.dataset.sidebar === "closed") {
      delete document.documentElement.dataset.sidebar
    }
  }, [open])

  return (
    <SidebarProvider
      open={open}
      onOpenChange={saveOpen}
      peekOnHover
    >
      {children}
    </SidebarProvider>
  )
}

export { DocsSidebarProvider }
