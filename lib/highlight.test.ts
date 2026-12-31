import { describe, expect, test } from "bun:test"

import { highlightToHtml } from "@/lib/highlight"

describe("highlightToHtml", () => {
  test("colors code with token classes, never fixed colors or inline styles", async () => {
    const html = await highlightToHtml('const answer = "42" // why', "typescript")
    expect(html).toContain('<pre class="shiki hub"')
    expect(html).toContain('<span class="k">const</span>')
    expect(html).toMatch(/<span class="[se]">[^<]*"42/)
    expect(html).toContain('class="m"')
    expect(html).not.toContain("style=")
    expect(html).not.toMatch(/#[0-9a-f]{3,8}\b/i)
  })

  test("shows a language it doesn't know as escaped plain text", async () => {
    const html = await highlightToHtml("<b>hi</b>", "cobol")
    expect(html).not.toContain("--shiki-token-")
    expect(html).not.toContain("<b>")
    expect(html).toContain("hi")
  })
})
