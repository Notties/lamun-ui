"use client"

import * as React from "react"

type Box = Pick<HTMLElement, "scrollWidth" | "clientWidth" | "scrollHeight" | "clientHeight">

/** Whether a box's content is bigger than the box, so it scrolls. */
function overflows(box: Box) {
  return box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1
}

// A container that scrolls takes a place in the tab order, so a keyboard can
// reach it and scroll it with the arrow keys (WCAG 2.1.1); one whose content
// fits stays out of the way. Give it a visible focus style.
function useScrollFocus<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)

  React.useEffect(() => {
    const element = ref.current
    if (!element) return
    const update = () => {
      if (overflows(element)) element.tabIndex = 0
      else element.removeAttribute("tabindex")
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    for (const child of element.children) observer.observe(child)
    return () => observer.disconnect()
  }, [])

  return ref
}

export { overflows, useScrollFocus }
