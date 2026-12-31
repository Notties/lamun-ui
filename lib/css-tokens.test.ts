import { describe, expect, test } from "bun:test"

import { parseCssTokens } from "@/lib/css-tokens"

describe("parseCssTokens", () => {
  test("reads custom properties and joins multi-line values", () => {
    const css = [
      ":root {",
      "  --success: #dbecdd;",
      "  /* --ignored: red; */",
      "  --shadow-popover:",
      "    0 0 0 1px rgba(15, 15, 15, 0.05),",
      "    0 3px 6px rgba(15, 15, 15, 0.1);",
      "}",
    ].join("\n")
    expect(parseCssTokens(css)).toEqual({
      "--success": "#dbecdd",
      "--shadow-popover":
        "0 0 0 1px rgba(15, 15, 15, 0.05), 0 3px 6px rgba(15, 15, 15, 0.1)",
    })
  })

  test("keeps the first declaration of a name", () => {
    expect(parseCssTokens(":root { --a: 1px; } .x { --a: 2px; }")["--a"]).toBe("1px")
  })
})
