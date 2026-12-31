import { Glob } from "bun"
import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"

/**
 * The layers, from the bottom: a sticky header is 10, the sidebar 20, a picker
 * that opens in place 20 to 40, and whatever floats over the page (dialogs,
 * sheets, menus, tooltips) is 50. Those all share one number, so the last to
 * open is on top: a menu in a dialog, or a dialog opened from a menu.
 */
const FLOATING = 50

// A toast is often about what was just done in a dialog, so it's over that at 60.
const TOAST = "components/ui/toast.tsx"

// Follows the pointer while a number is dragged; nothing opens meanwhile.
const EXCEPT = new Set(["components/arc/scrub-input/scrub-input.module.css"])

/** What a class ends up with: the last rule wins, which is how scripts/arc-states.css corrects Arc. */
function layers(css: string) {
  const found = new Map<string, number>()
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const value = /z-index:\s*(-?\d+)/.exec(body)
    if (!value) continue
    for (const selector of selectors.replace(/\/\*[\s\S]*?\*\//g, "").split(",")) {
      found.set(selector.trim().replace(/:not\([^)]*\)$/, ""), Number(value[1]))
    }
  }
  return found
}

describe("z-index", () => {
  test("nothing in Arc's styles goes over the layer dialogs and menus share", () => {
    const over = [...new Glob("components/arc/**/*.css").scanSync(".")]
      // Windows gives backslashes.
      .map((file) => file.replaceAll("\\", "/"))
      .filter((file) => !EXCEPT.has(file))
      .flatMap((file) =>
        [...layers(readFileSync(file, "utf8"))]
          .filter(([, value]) => value > FLOATING)
          .map(([selector, value]) => `${file} ${selector} ${value}`)
      )
    expect(over).toEqual([])
  })

  test("nor in this system's own components, or beUI's", () => {
    const files = [...new Glob("components/{ui,docs,theme,beui}/**/*.tsx").scanSync(".")].map((file) => file.replaceAll("\\", "/"))
    const over = files.filter((file) => file !== TOAST).flatMap((file) =>
      [...readFileSync(file, "utf8").matchAll(/\bz-\[?(\d+)/g)]
        .filter(([, value]) => Number(value) > FLOATING)
        .map(([name]) => `${file} ${name}`)
    )
    expect(over).toEqual([])
  })
})
