import { describe, expect, test } from "bun:test"

import * as kit from "@/components/beui/sounds"
import { soundGroups } from "@/lib/docs/sounds"
import { soundOfChange, soundOfInput, soundOfPick, soundOfState, soundOfToast, USES, type ControlState } from "@/lib/interface-sounds"

const still: ControlState = {
  checked: null,
  pressed: null,
  picked: null,
  expanded: null,
  unfolded: null,
  sort: null,
  dialogs: 0,
  current: null,
}
const checked = (value: string): ControlState => ({ ...still, checked: value })
const expanded = (value: string): ControlState => ({ ...still, expanded: value })
// One is only ever compared with another, so any two objects will do.
const picked = (name: string) => ({ ...still, picked: { name } as unknown as Element })

const inKit = Object.entries(kit)
  .filter(([, value]) => typeof value === "object" && "play" in value)
  .map(([name]) => name.replace(/Sound$/, ""))

describe("interface sounds", () => {
  test("say which way a control went", () => {
    expect(soundOfChange("switch", checked("false"), checked("true"))).toBe("toggleOn")
    expect(soundOfChange("switch", checked("true"), checked("false"))).toBe("toggleOff")
    expect(soundOfChange("checkbox", checked("false"), checked("true"))).toBe("check")
    expect(soundOfChange("checkbox", checked("true"), checked("false"))).toBe("tap")
    expect(soundOfChange("radio", checked("false"), checked("true"))).toBe("select")
    expect(soundOfChange(null, expanded("false"), expanded("true"))).toBe("open")
  })

  test("stay quiet when nothing changed", () => {
    const same = picked("one")
    expect(soundOfChange("switch", checked("true"), checked("true"))).toBeNull()
    expect(soundOfChange("radio", checked("true"), checked("true"))).toBeNull()
    expect(soundOfChange(null, same, same)).toBeNull()
    expect(soundOfChange(null, still, still)).toBeNull()
  })

  test("are heard for another tab, not for one that went away", () => {
    expect(soundOfChange(null, picked("one"), picked("two"))).toBe("select")
    expect(soundOfChange(null, picked("one"), still)).toBeNull()
  })

  test("are heard once an arrow key picks the next radio button", () => {
    const before = { ...picked("one"), checked: "true" }
    expect(soundOfChange("radio", before, { ...picked("two"), checked: "false" })).toBe("select")
  })

  test("leave closing to what closed it", () => {
    expect(soundOfChange(null, expanded("true"), expanded("false"))).toBeNull()
  })

  test("tell a page that opened from a row that did", () => {
    expect(soundOfChange(null, still, { ...still, current: "page" })).toBe("navigate")
    expect(soundOfChange(null, still, { ...still, current: "true" })).toBe("select")
    expect(soundOfChange(null, { ...still, current: "page" }, { ...still, current: "page" })).toBeNull()
    expect(soundOfChange(null, { ...still, current: "true" }, still)).toBeNull()
  })

  test("follow a button that stays pressed, and what folds out in place", () => {
    expect(soundOfChange(null, { ...still, pressed: "false" }, { ...still, pressed: "true" })).toBe("select")
    expect(soundOfChange(null, { ...still, pressed: "true" }, { ...still, pressed: "false" })).toBe("tap")
    expect(soundOfChange(null, { ...still, unfolded: "false" }, { ...still, unfolded: "true" })).toBe("expand")
    expect(soundOfChange(null, { ...still, unfolded: "true" }, { ...still, unfolded: "false" })).toBe("collapse")
    // Gone from the page is not folded.
    expect(soundOfChange(null, { ...still, unfolded: "true" }, still)).toBeNull()
  })

  test("hear a dialog whichever way it opens and closes", () => {
    expect(soundOfChange(null, still, { ...still, dialogs: 1 })).toBe("open")
    expect(soundOfChange(null, { ...still, dialogs: 2 }, { ...still, dialogs: 1 })).toBe("close")
  })

  test("hear a column sorted, and sorted the other way", () => {
    expect(soundOfChange(null, still, { ...still, sort: "ascending" })).toBe("switch")
    expect(soundOfChange(null, { ...still, sort: "ascending" }, { ...still, sort: "descending" })).toBe("switch")
  })

  test("tell ticking in a menu from picking", () => {
    expect(soundOfPick("option", null)).toBe("select")
    expect(soundOfPick("menuitemcheckbox", "false")).toBe("check")
    expect(soundOfPick("menuitemcheckbox", "true")).toBe("tap")
  })

  test("hear the browser's own inputs, but not text", () => {
    expect(soundOfInput({ type: "checkbox", role: null, checked: true })).toBe("check")
    expect(soundOfInput({ type: "checkbox", role: "switch", checked: false })).toBe("toggleOff")
    expect(soundOfInput({ type: "radio", role: null, checked: true })).toBe("select")
    expect(soundOfInput({ type: "text", role: null, checked: false })).toBeNull()
  })

  test("go by the first word of a data-sound-state", () => {
    expect(soundOfState("swipe 3")).toBe("swipe")
    expect(soundOfState("chime")).toBe("chime")
    expect(soundOfState(null)).toBeNull()
    expect(soundOfState("")).toBeNull()
  })

  test("leave typing quiet", () => {
    expect(["Enter", " ", "Escape", "ArrowLeft", "PageUp"].every((key) => USES.test(key))).toBe(true)
    expect(["a", "ก", "1", "Backspace", "Tab", "Shift"].some((key) => USES.test(key))).toBe(false)
  })

  test("wait for a loading toast to say how it went", () => {
    expect(soundOfToast("loading")).toBeNull()
    expect(soundOfToast("success")).toBe("success")
    expect(soundOfToast("error")).toBe("error")
    expect(soundOfToast("plain")).toBe("pop")
    expect(soundOfToast("plain", { over: false })).toBe("success")
    expect(soundOfToast("success", { over: true })).toBe("tap")
  })
})

describe("the Sound page", () => {
  test("has every sound once, and no other", () => {
    const listed = soundGroups.flatMap((group) => group.sounds.map((sound) => sound.name as string))
    expect(listed.toSorted()).toEqual(inKit.toSorted())
  })
})
