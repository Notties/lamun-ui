// Which sound goes with what somebody just did to a control. It reads the
// states that screen readers go by, so it fits every component that sets them
// and none has to know about sound. What has no such state says it itself, with
// `data-sound` or `data-sound-state`. components/ui/sound.tsx listens and plays;
// lib/docs/component-sounds.ts lists what each component comes to.

import type * as kit from "@/components/beui/sounds"
import type { Sound } from "@/components/beui/sounds/engine"
import type { ToastKind } from "@/lib/toast-store"

type Kit = typeof kit
type SoundKey = { [Key in keyof Kit]: Kit[Key] extends Sound ? Key : never }[keyof Kit]

/** Every sound by the name it goes by in `data-sound`: "tap", "send", "toggleOn"… */
export type SoundName = SoundKey extends `${infer Name}Sound` ? Name : never

/** What a control was before, or is after, somebody used it. */
export type ControlState = {
  /** `aria-checked` of a switch, a checkbox or a radio button. */
  checked: string | null
  /** `aria-pressed` of a button that stays pressed. */
  pressed: string | null
  /** The picked one of the tabs or the radio buttons the control is among. */
  picked: Element | null
  /** `aria-expanded` of a button that opens something over the page. */
  expanded: string | null
  /** `aria-expanded` of what folds out in place: an accordion, a branch of a tree. */
  unfolded: string | null
  /** `aria-sort` of the column whose heading the control is in. */
  sort: string | null
  /** How many dialogs and sheets are open. */
  dialogs: number
  /** `aria-current` of a link or a button: the page, the row or the step it leads to is the one that's open. */
  current: string | null
}

/** The browser's own checkbox and radio button say so themselves (`soundOfInput`). */
export const CHECKED = ':is([role="switch"], [role="checkbox"], [role="radio"])[aria-checked]:not(input)'
/** What only one of can be picked, and the one that is. */
export const CHOICES = '[role="tablist"], [role="radiogroup"]'
export const CHOSEN = '[role="tab"][aria-selected="true"], [role="radio"][aria-checked="true"]'
export const PRESSED = "[aria-pressed]"
export const OPENS = ':is([aria-haspopup], [role="combobox"])[aria-expanded]'
export const UNFOLDS = '[aria-expanded]:not([aria-haspopup], [role="combobox"])'
export const LEADS = "a, button"
export const SORTED = '[role="columnheader"], th'
/** An option of a select, or an action in a menu. */
export const PICKED = ':is([role="option"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]):not([aria-haspopup], [aria-disabled="true"], [data-disabled]:not([data-disabled="false"]))'
/** Not a popover, which is a dialog too: picking something in it usually closes it. */
export const DIALOG = ':is([role="dialog"], [role="alertdialog"])[data-state="open"]:not([data-radix-popper-content-wrapper] *)'
/** What has a value that moves in steps. */
export const STEPS = ':is([role="slider"], [role="spinbutton"])'

/** The keys that use a control. The others type, and typing is quiet. */
export const USES = /^(Enter| |Escape|Arrow\w+|Home|End|PageUp|PageDown)$/

/** The sound for a control that changed, or none if it didn't. */
export function soundOfChange(role: string | null, before: ControlState, after: ControlState): SoundName | null {
  if (before.checked !== after.checked && after.checked !== null) {
    if (role === "switch") return after.checked === "true" ? "toggleOn" : "toggleOff"
    if (role === "checkbox") return after.checked === "true" ? "check" : "tap"
    if (after.checked === "true") return "select"
  }
  if (before.pressed !== after.pressed && after.pressed !== null) return after.pressed === "true" ? "select" : "tap"
  if (before.picked && after.picked && before.picked !== after.picked) return "select"
  if (before.expanded === "false" && after.expanded === "true") return "open"
  if (before.dialogs !== after.dialogs) return after.dialogs > before.dialogs ? "open" : "close"
  if (before.unfolded !== after.unfolded && before.unfolded !== null && after.unfolded !== null) {
    return after.unfolded === "true" ? "expand" : "collapse"
  }
  if (before.sort !== after.sort) return "switch"
  if (before.current !== after.current && after.current !== null) return after.current === "page" ? "navigate" : "select"
  return null
}

/** The sound for one of the browser's own inputs that changed. */
export function soundOfInput({ type, role, checked }: { type: string; role: string | null; checked: boolean }): SoundName | null {
  if (type === "radio") return "select"
  if (type !== "checkbox") return null
  if (role === "switch") return checked ? "toggleOn" : "toggleOff"
  return checked ? "check" : "tap"
}

/** The sound for an option or an action, from what it was when it was picked. */
export function soundOfPick(role: string | null, checked: string | null): SoundName {
  if (role !== "menuitemcheckbox") return "select"
  return checked === "true" ? "tap" : "check"
}

/**
 * The sound in a `data-sound-state` that changed. Its first word is the name;
 * what follows only tells one time from the next: "swipe 2", "swipe 3".
 */
export const soundOfState = (state: string | null) => state?.split(" ")[0] || null

const ofToast: Record<ToastKind, SoundName | null> = {
  success: "success",
  error: "error",
  warning: "warning",
  info: "notify",
  plain: "pop",
  // It says how it went when it's done.
  loading: null,
}

/** What can be called back is done all the same, and calling it back is no success to cheer. */
export const soundOfToast = (kind: ToastKind, undo?: { over: boolean }) => (undo ? (undo.over ? "tap" : "success") : ofToast[kind])

/**
 * When to look whether something changed, in ms after it was used. Most of it
 * has right away; a page that opens takes a moment, and is heard as it comes.
 */
export const LOOKS = [20, 100, 250, 500]

/** How soon after somebody used something a field that turns invalid is their answer, in ms. */
export const ANSWERS = 500

/** How soon the same sound can play again, in ms: a finger's tap arrives as more than one event. */
export const AGAIN = 60

/** How long a value can go on moving, in ms, after it was let go, as a dial does. */
export const COASTS = 250
