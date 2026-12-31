import { cacheLife } from "next/cache"

import { highlightToHtml } from "@/lib/highlight"

// Code only changes with a new build, so it's highlighted once, at build time.
export async function highlight(code: string, lang: string) {
  "use cache"
  cacheLife("max")
  return highlightToHtml(code, lang)
}
