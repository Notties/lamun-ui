import { readFileSync } from "node:fs"
import path from "node:path"

import { sounds } from "./arc-sounds"

// Faults in Arc itself, put right: hover and focus states, for the most part.
// Also the icons it draws by hand, which arc-icons.ts can't swap by name.
// sync-arc.ts applies these to the files it fetches; arc-fixes.test.ts checks
// the ones in the repository.

const EYE: [from: string, to: string] = [
  "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
  "M12 4C7.81811 4 4.97196 6.49956 3.27489 8.70433C2.42496 9.80853 2 10.3606 2 12C2 13.6394 2.42496 14.1915 3.27489 15.2957C4.97196 17.5004 7.81811 20 12 20C16.1819 20 19.028 17.5004 20.7251 15.2957C21.575 14.1915 22 13.6394 22 12C22 10.3606 21.575 9.80853 20.7251 8.70433C19.028 6.49956 16.1819 4 12 4Z",
]

/** Changes that a rule added at the end of the file can't make. */
export const edits: Record<string, [from: string | RegExp, to: string][]> = {
  // A button that's off but can still take focus (aria-disabled) shouldn't
  // answer the pointer. A busy one keeps its hover color until it's done.
  "button.module.css": [
    [
      /:(hover|active):not\(:disabled\)/g,
      ':$1:not(:disabled, :where([aria-disabled="true"]:not([aria-busy="true"])))',
    ],
  ],
  // The CSS compiler joins this selector and the one before it with :is(),
  // which gives both the weight of the heavier: hover then hides focus.
  "number-field.module.css": [
    [
      ".field:has(.label[data-scrub]:hover) .control {",
      ":where(.field:has(.label[data-scrub]:hover)) .control {",
    ],
  ],
  // Motion makes a draggable item a tab stop. The swatch in it already is one.
  "color-picker.tsx": [
    ['className={styles.swatchSlot}', 'tabIndex={-1} className={styles.swatchSlot}'],
  ],
  // Node writes a range with thin spaces and Chrome with plain ones, so a range
  // rendered on the server didn't match the browser's (a hydration error).
  "date-range-picker.tsx": [
    [
      "formatters.label.formatRange(range.start, range.end)",
      String.raw`formatters.label.formatRange(range.start, range.end).replace(/[\u2009\u202f]/g, " ")`,
    ],
  ],
  // Its rows are on a solid layer of their own, or their text is soft on
  // Windows: see pop-inside in app/globals.css.
  "context-menu.tsx": [
    ["        <motion.span className={styles.highlight}", '        <div style={{ backgroundColor: "inherit", backfaceVisibility: "hidden" }}><motion.span className={styles.highlight}'],
    ["        </button>)}\n      </motion.div>}", "        </button>)}</div>\n      </motion.div>}"],
  ],
  // The menu's highlight skipped items that can be checked (menuitemcheckbox).
  // And its rows are on a solid layer, as in the context menu above.
  "page-header.tsx": [
    [`closest<HTMLElement>('[role="menuitem"]')`, `closest<HTMLElement>('[role^="menuitem"]')`],
    ["        <motion.span className={styles.highlight}", '        <div style={{ backgroundColor: "inherit", backfaceVisibility: "hidden" }}><motion.span className={styles.highlight}'],
    ["        </Fragment>)}\n      </DropdownPrimitive.Content>", "        </Fragment>)}</div>\n      </DropdownPrimitive.Content>"],
  ],
  // Until the chart was first seen, its axis was laid out for values from 0 to
  // 1. A label for 800 then sat far off the page, which could scroll sideways.
  "ridgeline.tsx": [
    [
      "useRef({ shapes: new Map<string, Shape>(), lo: 0, hi: 1 })",
      "useRef({ shapes: new Map<string, Shape>(), lo: model.lo, hi: model.hi })",
    ],
  ],
  // Icons Arc draws by hand, as Solar draws them. Icon Morph's shapes and the
  // ticks that draw themselves stay Arc's: they are animations.
  "copy-button.tsx": [
    [
      'import styles from "./copy-button.module.css";',
      'import { CopyIcon, DangerCircleIcon } from "@solar-icons/react/linear";\nimport styles from "./copy-button.module.css";',
    ],
    [/function CopyIcon\(\{ size \}[\s\S]*?\n\}\n\n/, ""],
    [/<svg [^>]*>\s*<circle cx="12" cy="12" r="9" \/>.*\s*<\/svg>/, "<DangerCircleIcon size={size} />"],
  ],
  "password-field.tsx": [EYE],
  "password-strength.tsx": [EYE],
}

/** The parts of arc-states.css, by the stylesheet each is added to. */
export const states: Record<string, string> = Object.fromEntries(
  readFileSync(path.join(import.meta.dir, "arc-states.css"), "utf8")
    .split("/* @file ")
    .slice(1)
    .map((part) => {
      const end = part.indexOf(" */\n")
      return [part.slice(0, end), part.slice(end + 4).trim()]
    })
)

const STATES_HEADING = "/* Fixes from scripts/arc-states.css. */"

/** Applies the edits, then adds the states, for one of Arc's files. */
export function fixArc(name: string, source: string) {
  // A layer of its own keeps text soft on Windows, even while nothing moves.
  // Browsers give one by themselves for as long as something does.
  let code = name.endsWith(".css") ? source.replace(/\s*will-change: transform[^;}]*;?/g, "") : source
  for (const [from, to] of [...(edits[name] ?? []), ...(sounds[name] ?? [])]) {
    const fixed = code.replace(from, to)
    if (fixed === code) {
      throw new Error(`${name} changed upstream; update scripts/arc-fixes.ts or arc-sounds.ts for: ${from}`)
    }
    code = fixed
  }
  if (states[name]) {
    for (const className of classesIn(states[name])) {
      if (!classesIn(code).has(className)) {
        throw new Error(`${name} has no .${className} anymore; update scripts/arc-states.css`)
      }
    }
    code = `${code.trimEnd()}\n\n${STATES_HEADING}\n${states[name]}\n`
  }
  return code
}

function classesIn(css: string) {
  return new Set(
    [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/\.([a-z][\w-]*)/gi)].map(([, name]) => name)
  )
}
