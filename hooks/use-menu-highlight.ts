import * as React from "react"

const ITEM = '[role^="menuitem"], [role="option"]'

/**
 * Arc's menu highlight: one shape glides between the rows as the pointer
 * moves, and jumps for the keyboard. DropdownMenu and Select share it: Radix
 * focuses the row under the pointer
 * (and the menu itself when the pointer leaves the rows), so focus is all it
 * follows. Until it has a row, each row paints its own focus fill.
 */
export function useMenuHighlight() {
  const highlight = React.useRef<HTMLSpanElement>(null)
  const byPointer = React.useRef(false)
  const leaving = React.useRef<ReturnType<typeof setTimeout>>(undefined)

  React.useEffect(() => () => clearTimeout(leaving.current), [])

  const hide = () => {
    const shape = highlight.current
    if (shape) {
      shape.dataset.state = "hidden"
    }
  }

  return {
    highlight,
    menuProps: {
      onPointerMoveCapture: () => {
        byPointer.current = true
      },
      onKeyDownCapture: () => {
        byPointer.current = false
      },
      onFocusCapture: (event: React.FocusEvent<HTMLElement>) => {
        const shape = highlight.current
        const menu = event.currentTarget
        const row = (event.target as HTMLElement).closest<HTMLElement>(ITEM)
        if (!shape) {
          return
        }
        clearTimeout(leaving.current)
        // A submenu's events bubble here too. Its rows aren't ours: they sit in
        // the submenu's own box, so their offsets don't fit this shape.
        if (!row || row.offsetParent !== shape.offsetParent) {
          // Long enough to cross a separator without fading out.
          leaving.current = setTimeout(hide, byPointer.current ? 70 : 0)
          return
        }
        const shown = shape.dataset.state === "shown"
        shape.dataset.glide = String(shown && byPointer.current)
        // The one that's chosen, in a select or a menu, has the accent tint,
        // which darkens a step here.
        const chosen =
          (row.role === "option" || row.role === "menuitemradio") &&
          row.dataset.state === "checked"
        shape.dataset.variant = chosen
          ? "checked"
          : (row.dataset.variant ?? "default")
        // Two can share a line, so it's as wide as the row too.
        shape.style.translate = `${row.offsetLeft}px ${row.offsetTop}px`
        shape.style.width = `${row.offsetWidth}px`
        shape.style.height = `${row.offsetHeight}px`
        shape.dataset.state = "shown"
        menu.dataset.highlight = "ready"
      },
    },
  }
}
