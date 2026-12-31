import { describe, expect, test } from "bun:test"

import { keyLabel, pressedLetter } from "@/lib/keys"

describe("keyLabel", () => {
  test("mod is Command on a Mac and Ctrl elsewhere", () => {
    expect(keyLabel("mod", true)).toBe("⌘")
    expect(keyLabel("mod", false)).toBe("Ctrl")
  })

  test("modifiers use the Mac symbols on a Mac", () => {
    expect(keyLabel("shift", true)).toBe("⇧")
    expect(keyLabel("alt", true)).toBe("⌥")
    expect(keyLabel("ctrl", true)).toBe("⌃")
    expect(keyLabel("shift", false)).toBe("Shift")
    expect(keyLabel("alt", false)).toBe("Alt")
  })

  test("ignores case for modifier names", () => {
    expect(keyLabel("Shift", true)).toBe("⇧")
    expect(keyLabel("MOD", false)).toBe("Ctrl")
  })

  test("shows other keys as written", () => {
    expect(keyLabel("K", true)).toBe("K")
    expect(keyLabel("Esc", false)).toBe("Esc")
    expect(keyLabel("\\", true)).toBe("\\")
  })
})

describe("pressedLetter", () => {
  test("is the letter, small, with or without Shift", () => {
    expect(pressedLetter({ code: "KeyB", key: "b" })).toBe("b")
    expect(pressedLetter({ code: "KeyB", key: "B" })).toBe("b")
  })

  test("is the Latin letter of the key while typing Thai", () => {
    expect(pressedLetter({ code: "KeyA", key: "ฟ" })).toBe("a")
    expect(pressedLetter({ code: "KeyI", key: "ร" })).toBe("i")
  })

  test("follows a layout that moves the letters", () => {
    // Dvorak has C on the I key: Ctrl+C there has to stay Ctrl+C.
    expect(pressedLetter({ code: "KeyI", key: "c" })).toBe("c")
  })

  test("leaves the other keys alone", () => {
    expect(pressedLetter({ code: "Escape", key: "Escape" })).toBe("Escape")
    expect(pressedLetter({ code: "Digit1", key: "1" })).toBe("1")
  })
})
