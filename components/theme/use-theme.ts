"use client"

import * as React from "react"

import {
  parseSavedTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
  THEME_VERSION,
  type ThemeVars,
} from "@/lib/theme-vars"
import { defaultTheme, type ThemeConfig } from "@/lib/themes"

const listeners = new Set<() => void>()
const themeKeys = Object.keys(resolveTheme(defaultTheme))

function emit() {
  for (const listener of listeners) {
    listener()
  }
}

function readSaved() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY)
  } catch {
    return null
  }
}

function parseSaved(raw: string | null): ThemeConfig | null {
  if (!raw) {
    return null
  }
  try {
    return parseSavedTheme(JSON.parse(raw))
  } catch {
    return null
  }
}

/** Writes theme variables onto <html>, or clears them to fall back to the default. */
function applyVars(vars: ThemeVars | null) {
  const style = document.documentElement.style
  for (const key of themeKeys) {
    style.removeProperty(key)
  }
  for (const [key, value] of Object.entries(vars ?? {})) {
    style.setProperty(key, value)
  }
}

/** Puts a theme on the page and in the browser, for the next visit's first paint. */
function applyAndSave(config: ThemeConfig) {
  const vars = resolveTheme(config)
  applyVars(vars)
  try {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify({ version: THEME_VERSION, config, vars }))
  } catch {
    // Storage can be unavailable (private mode); the theme still applies here.
  }
}

// Recomputed from the saved config, so edits to lib/themes.ts win over
// variables saved by an older version.
export function applySavedTheme() {
  const config = parseSaved(readSaved())
  if (config) {
    applyAndSave(config)
  } else {
    applyVars(null)
  }
}

export function setTheme(config: ThemeConfig) {
  applyAndSave(config)
  emit()
}

export function resetTheme() {
  applyVars(null)
  try {
    localStorage.removeItem(THEME_STORAGE_KEY)
  } catch {
    // Nothing saved to remove.
  }
  emit()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

export function useTheme() {
  const raw = React.useSyncExternalStore(subscribe, readSaved, () => null)
  const saved = parseSaved(raw)
  return { theme: saved ?? defaultTheme, isCustomized: saved !== null }
}
