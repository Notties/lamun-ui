// Writes components/docs/arc-styles.ts: the styles of every Arc component, in one
// order that suits all of them. Run it when a component comes or goes:
//
//   bun scripts/arc-styles.ts
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs"
import path from "node:path"
import { Glob } from "bun"

const root = path.join(import.meta.dir, "..")
export const stylesFile = path.join(root, "components/docs/arc-styles.ts")

const head = `// Written by scripts/arc-styles.ts.
//
// The styles of every Arc component, for the page that shows them. A demo comes
// in by itself (components/docs/demo.tsx), and the server doesn't know which
// styles go with it: without these it's in the page before it has any. Only the
// server reads this, so none of it is code for the browser.
//
// The order is the one they're imported in, so a component's own styles come
// after those of what it's made of, and win over them.
`

const slashed = (file: string) => path.relative(root, file).replaceAll("\\", "/")

/** The file an import is from, when it's one of ours. */
function fileOf(from: string, name: string) {
  const base = name.startsWith("@/") ? path.join(root, name.slice(2)) : name.startsWith(".") ? path.join(path.dirname(from), name) : undefined
  return base && ["", ".tsx", ".ts", "/index.tsx", "/index.ts"].map((end) => base + end).find((file) => existsSync(file) && statSync(file).isFile())
}

export function arcStyles() {
  const seen = new Set<string>()
  const styles: string[] = []

  function read(file: string) {
    if (seen.has(file)) return
    seen.add(file)
    if (file.endsWith(".css")) {
      if (file.endsWith(".module.css")) styles.push(slashed(file))
      return
    }
    for (const [, name] of readFileSync(file, "utf8").matchAll(/^(?:import|export)\s(?!type\s)[^"']*?["']([^"']+)["']/gm)) {
      const next = fileOf(file, name)
      if (next) read(next)
    }
  }

  // The demos first, as they use the components together. What none of them uses comes last.
  for (const pattern of ["components/demos/*.tsx", "components/arc/**/*.module.css"]) {
    for (const file of [...new Glob(pattern).scanSync(root)].sort()) read(path.join(root, file))
  }
  return `${head}${styles.map((file) => `import "@/${file}"`).join("\n")}\n`
}

if (import.meta.main) writeFileSync(stylesFile, arcStyles())
