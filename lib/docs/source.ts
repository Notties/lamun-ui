import { readFile } from "node:fs/promises"
import path from "node:path"
import { cacheLife } from "next/cache"

// Files are shown verbatim on the docs pages. They only change with a new
// build, so the read is cached for as long as possible.

function checked(name: string) {
  if (!/^[a-z0-9-]+$/.test(name)) {
    throw new Error(`Invalid file name: ${name}`)
  }
  return `${name}.tsx`
}

async function read(file: string) {
  const source = await readFile(file, "utf8")
  return source.replace(/\r\n/g, "\n").trimEnd()
}

export async function readDemoSource(name: string) {
  "use cache"
  cacheLife("max")

  return read(path.join(process.cwd(), "components", "demos", checked(name)))
}
