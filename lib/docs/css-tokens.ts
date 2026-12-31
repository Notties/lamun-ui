import { readFile } from "node:fs/promises"
import path from "node:path"
import { cacheLife } from "next/cache"

import { parseCssTokens } from "@/lib/css-tokens"

// The custom properties in app/globals.css (status and tag colors, shadows),
// for DESIGN.md. They only change with a new build, so the read is cached for
// as long as possible, like the demo sources.
export async function readCssTokens() {
  "use cache"
  cacheLife("max")

  const css = await readFile(path.join(process.cwd(), "app", "globals.css"), "utf8")
  return parseCssTokens(css)
}
