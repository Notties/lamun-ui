import { describe, expect, test } from "bun:test"

import { movesFocus } from "@/components/focus-mode"

const press = (key: string, held = {}) => movesFocus({ key, metaKey: false, ctrlKey: false, altKey: false, ...held })

describe("the focus ring comes back", () => {
  test("for keys that move or act on the focus", () => {
    expect(["Tab", "ArrowRight", "Home", "End", "PageDown", "Enter", " "].filter((key) => !press(key))).toEqual([])
  })

  test("not for a shortcut, a letter, or closing with Escape", () => {
    expect(["Shift", "Meta", "a", "Escape"].filter((key) => press(key))).toEqual([])
    expect(press("Tab", { metaKey: true })).toBe(false)
    expect(press("ArrowLeft", { altKey: true })).toBe(false)
  })
})
