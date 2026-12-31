"use client"

import * as React from "react"

import { applySavedTheme } from "@/components/theme/use-theme"
import { THEME_STORAGE_KEY } from "@/lib/theme-vars"

// The inline script applies the saved theme before paint. This re-applies it
// after mount (dev Strict Mode can reset <html>) and follows other tabs.
export function ThemeSync() {
  React.useLayoutEffect(() => {
    applySavedTheme()

    function onStorage(event: StorageEvent) {
      if (event.key === THEME_STORAGE_KEY) {
        applySavedTheme()
      }
    }

    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  return null
}
