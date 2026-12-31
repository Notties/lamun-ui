import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { describe, expect, test } from "bun:test"

import { translatable } from "@/lib/docs/translatable"

const root = path.join(import.meta.dir, "..", "..", "messages", "docs", "th")

/** What messages/docs/th holds, by file: "components/button" → { English: Thai }. */
const thai: Record<string, Record<string, string>> = Object.fromEntries(
  ["components", "foundations", "pages"].flatMap((kind) =>
    readdirSync(path.join(root, kind)).map((file) => [
      `${kind}/${path.basename(file, ".json")}`,
      JSON.parse(readFileSync(path.join(root, kind, file), "utf8")),
    ])
  )
)

/** The `code` in a text. Sorted, because Thai puts the words in another order. */
function codeIn(text: string) {
  return (text.match(/`[^`]+`/g) ?? []).toSorted()
}

describe("Thai docs", () => {
  // Write what this lists in messages/docs/th; until then it shows in English.
  test("have every text", () => {
    const missing = Object.entries(translatable).flatMap(([file, texts]) =>
      texts.filter((text) => !thai[file]?.[text]).map((text) => `${file}: ${text}`)
    )
    expect(missing).toEqual([])
  })

  test("have no text that is gone from the docs", () => {
    const gone = Object.entries(thai).flatMap(([file, texts]) =>
      Object.keys(texts)
        .filter((text) => !translatable[file]?.includes(text))
        .map((text) => `${file}: ${text}`)
    )
    expect(gone).toEqual([])
  })

  test("keep the code in each text as it is", () => {
    for (const [file, texts] of Object.entries(thai)) {
      for (const [english, text] of Object.entries(texts)) {
        expect(codeIn(text), `${file}: ${english}`).toEqual(codeIn(english))
      }
    }
  })
})
