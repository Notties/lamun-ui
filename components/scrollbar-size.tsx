"use client"

import * as React from "react"

/** How wide a scrollbar is here, in px: nothing where they lie over the page. */
function measure() {
  const box = document.createElement("div")
  box.style.cssText = "position: absolute; visibility: hidden; width: 100px; height: 20px; overflow-y: scroll; scrollbar-width: thin"
  const inside = box.appendChild(document.createElement("div"))
  document.body.append(box)
  const size = 100 - inside.getBoundingClientRect().width
  box.remove()
  return Math.floor(size)
}

/**
 * Says how wide scrollbars are in `--scrollbar-size`, which `fade-edges` leaves
 * out of its fade. It changes with the browser's zoom, and with a mouse that's
 * plugged in.
 */
function ScrollbarSize() {
  React.useLayoutEffect(() => {
    const say = () => document.documentElement.style.setProperty("--scrollbar-size", `${measure()}px`)
    say()
    window.addEventListener("resize", say)
    return () => window.removeEventListener("resize", say)
  }, [])
  return null
}

export { ScrollbarSize }
