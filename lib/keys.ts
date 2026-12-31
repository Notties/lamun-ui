// Shortcut keys written once for every platform: "mod" is Command on a Mac
// and Ctrl elsewhere; the other modifiers use the Mac symbols on a Mac.
const macLabels: Record<string, string> = {
  mod: "⌘",
  ctrl: "⌃",
  alt: "⌥",
  shift: "⇧",
}

const otherLabels: Record<string, string> = {
  mod: "Ctrl",
  ctrl: "Ctrl",
  alt: "Alt",
  shift: "Shift",
}

/** What a key reads on this platform; keys other than modifiers as written. */
export function keyLabel(key: string, isMac: boolean) {
  return (isMac ? macLabels : otherLabels)[key.toLowerCase()] ?? key
}

/**
 * The letter of the key that was pressed, whatever the keyboard is set to: the
 * A key gives "ฟ" while typing Thai, and shortcuts still mean "a". A layout
 * that has the letter somewhere else (Dvorak) keeps its own place for it.
 */
export function pressedLetter({ code, key }: Pick<KeyboardEvent, "code" | "key">) {
  if (/^[a-z]$/i.test(key)) return key.toLowerCase()
  return code.startsWith("Key") ? code.slice(3).toLowerCase() : key
}
