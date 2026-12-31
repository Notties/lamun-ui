"use client"

import * as React from "react"

/** Keys that move or act on what has the focus. A shortcut's don't, such as a screenshot or another window. */
export function movesFocus({ key, metaKey, ctrlKey, altKey }: Pick<KeyboardEvent, "key" | "metaKey" | "ctrlKey" | "altKey">) {
  return !(metaKey || ctrlKey || altKey) && /^(Tab|Arrow\w+|Home|End|Page\w+|Enter| )$/.test(key)
}

const WIDTH = "--focus-outline-width"

/**
 * Keeps the focus ring for the keyboard. The browser can't tell when a script
 * moves the focus after a click, to the tab that was pressed or back to what
 * opened a menu, and would draw it. So while the mouse or a finger is in use
 * the ring of what has the focus has no width, as its color could fade and
 * flash, and `data-input` says so on <html> for what else shows on focus, such
 * as a tooltip.
 *
 * The width goes on the box around what has the focus, since some draw the ring
 * on that box or beside it. Not on <html>: everything on the page takes it from
 * there, and the browser would work out the style of all of it at a click, just
 * as something starts to move.
 */
export function FocusMode() {
  React.useEffect(() => {
    const root = document.documentElement
    const stop = new AbortController()
    const options = { capture: true, signal: stop.signal }
    let quiet: HTMLElement | null = null

    const ring = () => {
      quiet?.style.removeProperty(WIDTH)
      quiet = null
    }
    const noRing = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement) || target === document.body) return
      const around = target.parentElement
      const box = around && around !== document.body ? around : target
      if (box === quiet) return
      ring()
      quiet = box
      box.style.setProperty(WIDTH, "0px")
    }

    document.addEventListener(
      "pointerdown",
      () => {
        root.dataset.input = "pointer"
        noRing(document.activeElement)
      },
      options
    )
    document.addEventListener(
      "focusin",
      ({ target }) => {
        if (root.dataset.input === "pointer") noRing(target)
      },
      options
    )
    document.addEventListener(
      "keydown",
      (event) => {
        if (!movesFocus(event)) return
        delete root.dataset.input
        ring()
      },
      options
    )
    return () => {
      stop.abort()
      ring()
    }
  }, [])

  return null
}
