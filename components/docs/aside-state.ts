"use client"

import * as React from "react"

import { ASIDE_STORAGE_KEY } from "@/components/docs/sidebar-state"

// Whether the panel beside the page is open. <html data-aside="closed"> is what
// closes it: a rule in app/globals.css hides the panel, and the pre-paint
// script (sidebar-script.tsx) sets it from storage. The state is kept here as
// well, because a change of language renders <html> anew, without it.

let open: boolean | undefined

const isOpen = () => (open ??= document.documentElement.dataset.aside !== "closed")

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function markDocument() {
  if (isOpen()) {
    delete document.documentElement.dataset.aside
  } else {
    document.documentElement.dataset.aside = "closed"
  }
}

export function useAsideOpen() {
  // Before the paint, so a closed panel stays closed in the other language.
  React.useLayoutEffect(markDocument, [])

  return React.useSyncExternalStore(subscribe, isOpen, () => true)
}

export function toggleAside() {
  open = !isOpen()
  markDocument()
  try {
    localStorage.setItem(ASIDE_STORAGE_KEY, open ? "open" : "closed")
  } catch {
    // Storage can be unavailable; the state still applies on this page.
  }
  for (const listener of listeners) {
    listener()
  }
}
