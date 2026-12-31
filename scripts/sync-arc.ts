// Pulls the free (MIT) Arc components from https://uiarc.dev into
// components/arc, and their props into lib/docs/arc-api.json.
//
//   bun run sync:arc
//
// Everything under components/arc is generated: change it here, or wrap the
// component, instead of editing the files. Two of them are ours and stay:
// theme.css points Arc's tokens at this system's theme, and lib/icons.tsx draws
// Solar icons (arc-icons.ts has the list). Hover, focus and disabled states
// that are off in Arc, and a few layouts, are put right in scripts/arc-states.css.

import { mkdir, rm, writeFile } from "node:fs/promises"
import path from "node:path"

import { fixArc } from "./arc-fixes"
import { swapIcons } from "./arc-icons"

const ORIGIN = "https://uiarc.dev"
const OUT = path.join(import.meta.dir, "..", "components", "arc")
const API_FILE = path.join(import.meta.dir, "..", "lib", "docs", "arc-api.json")

/**
 * Free Arc components this system already has its own version of, in
 * components/ui, restyled to match Arc. They aren't documented twice; the
 * ones another Arc component builds on (button, tooltip…) are still pulled in.
 */
const IN_UI = new Set([
  "alert", "avatar", "badge", "breadcrumb", "button", "card", "checkbox",
  "command-palette", "date-picker", "dialog", "drawer", "dropdown-menu", "empty-state",
  "form-field", "input", "kbd", "popover", "radio-group", "scroll-area",
  "select", "skeleton", "switch", "tabs", "textarea", "toast", "toast-stack",
  "tooltip",
])

/** Light and dark switches; this system is light-only. */
const SKIPPED = new Set(["theme-switch", "theme-switch-split", "theme-switch-rise"])

/** The blocks that share a page on uiarc.dev, one variant each. */
const SHARED_PAGE: Record<string, string> = { "login-centered": "login", "signup-form": "login" }

type RegistryFile = { path: string; target: string; content: string }
type RegistryItem = {
  name: string
  type: string
  title: string
  description: string
  registryDependencies?: string[]
  files: RegistryFile[]
  meta: { tier: string }
}

async function get(url: string) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`${response.status} for ${url}`)
  }
  return response.text()
}

/** Fetches a few at a time, in order. */
async function mapPool<T, R>(items: T[], work: (item: T) => Promise<R>, size = 8) {
  const results: R[] = []
  let next = 0
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < items.length) {
        const index = next++
        results[index] = await work(items[index])
      }
    })
  )
  return results
}

const RADIX: Record<string, string> = {
  accordion: "Accordion",
  checkbox: "Checkbox",
  dialog: "Dialog",
  "dropdown-menu": "DropdownMenu",
  popover: "Popover",
  select: "Select",
  switch: "Switch",
  tabs: "Tabs",
  tooltip: "Tooltip",
}

/** Arc defaults missing portraits to photos on its own site; draw them here instead. */
const AVATARS = `/** A soft two-tone portrait for people without a photo, seeded by name. */
export function v2Avatar(seed: string | number): string {
  let hash = 0;
  for (const char of String(seed).trim().toLowerCase()) hash = (Math.imul(hash, 31) + char.charCodeAt(0)) >>> 0;
  const hue = hash % 360;
  const svg = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(\${hue} 80% 84%)"/><stop offset="1" stop-color="hsl(\${(hue + 50) % 360} 65% 62%)"/></linearGradient></defs><rect width="96" height="96" fill="url(#g)"/></svg>\`;
  return \`data:image/svg+xml,\${encodeURIComponent(svg)}\`;
}
`

/**
 * Arc's name, mark and hosted logos inside its blocks. The blocks here belong
 * to whoever uses them, so the brand is a prop or the wording is neutral.
 */
const UNBRANDED: Record<string, [from: string | RegExp, to: string][]> = {
  "login-centered.tsx": [
    ["export interface LoginCenteredProps {", "export interface LoginCenteredProps {\n  /** Your mark and name, at the top left. */\n  brand?: ReactNode;"],
    ["type FormEvent, type PointerEvent }", "type FormEvent, type PointerEvent, type ReactNode }"],
    ["export function LoginCentered({ ", "export function LoginCentered({ brand, "],
    [/<span className=\{styles\.mark\}>.*?<\/svg>Arc<\/span>/, "<span className={styles.mark}>{brand}</span>"],
    ["<h2>Sign in to Arc</h2>", "<h2>Sign in</h2>"],
    ['"Welcome to Arc"', '"Welcome"'],
  ],
  "signup-form.tsx": [["Create an Arc account", "Create an account"]],
  "site-footer.tsx": [
    ["ends in a large fading Arc mark", "ends in a large fading brand mark"],
    ["the Arc arch rises", "the brand mark rises"],
    ['brand = { name: "Arc" }', 'brand = { name: "Acme" }'],
    ['tagline = "React components with motion."', "tagline"],
  ],
  "contact-section.tsx": [["designers and engineers who use Arc", "people who use the product"]],
  "logo-marquee.tsx": [
    [/const exampleBrands: LogoMarqueeBrand\[\] = \[[\s\S]*?\n\];\n\n/, ""],
    ["brands?: LogoMarqueeBrand[];", "brands: LogoMarqueeBrand[];"],
    ["brands = exampleBrands,", "brands,"],
  ],
  "faq-section.tsx": [
    [/(export const faqExampleItems: FaqItem\[\] = \[)[\s\S]*?\n\];/, `$1
  { question: "How do I invite my team?", answer: "Open Settings, choose Members and add their email addresses. They get a link that works for seven days.", category: "Account" },
  { question: "Can I change my email address?", answer: "Yes. Change it under Settings, then confirm it from the message we send to the new address.", category: "Account" },
  { question: "Which plan do I need?", answer: "Start with the free plan. Move up when you need more seats or a longer history.", category: "Billing" },
  { question: "Can I cancel at any time?", answer: "Yes. You keep access until the end of the period you paid for.", category: "Billing" },
  { question: "Can I export my data?", answer: "Yes. Export everything as CSV or JSON from Settings, on any plan.", category: "Data" },
  { question: "What happens to deleted items?", answer: "They stay in the trash for 30 days, where you can restore them, and are then removed for good.", category: "Data" },
];`],
  ],
}

const registry = JSON.parse(await get(`${ORIGIN}/r/registry.json`)) as {
  items: { name: string; type: string; meta: { tier: string } }[]
}

const documented = registry.items
  .filter(
    ({ name, type, meta }) =>
      meta.tier === "free" &&
      (type === "registry:ui" || type === "registry:block") &&
      !IN_UI.has(name) &&
      !SKIPPED.has(name)
  )
  .map(({ name }) => name)

// The components and everything they build on.
const items = new Map<string, RegistryItem>()
let queue = ["arc-foundation", ...documented]
while (queue.length > 0) {
  const fetched = await mapPool(queue, async (name) =>
    JSON.parse(await get(`${ORIGIN}/r/${name}.json`)) as RegistryItem
  )
  for (const item of fetched) {
    items.set(item.name, item)
  }
  queue = [
    ...new Set(
      fetched.flatMap((item) =>
        (item.registryDependencies ?? []).map((url) => path.basename(url, ".json"))
      )
    ),
  ].filter((name) => !items.has(name))
}

// Arc and shadcn both call tokens --accent, --border or --text-sm and mean
// different things, so Arc's get an --arc- prefix everywhere.
const foundation = items.get("arc-foundation")!.files.find(({ path }) => path.endsWith("foundation.css"))!.content
const tokens = new Set(
  [...foundation.matchAll(/(?<![\w-])--([\w-]+)\s*:/g)].map(([, name]) => name).filter((name) => !name.startsWith("arc-"))
)

function transform(file: string, source: string) {
  let code = source
    .replace(/(?<![\w-])--([\w-]+)/g, (match, name) => (tokens.has(name) ? `--arc-${name}` : match))
    // Charts pick --series-1 to --series-4 by number.
    .replaceAll("--series-${", "--arc-series-${")
    // Nested corners stop at 8px in Arc; theme.css lowers that in sharp themes.
    .replaceAll("max(8px,", "max(var(--arc-radius-min),")
  if (file.endsWith("v2-avatars.ts")) {
    return AVATARS
  }
  if (/\.tsx?$/.test(file)) {
    code = code
      .replace(/import \* as (\w+) from "@radix-ui\/react-([\w-]+)";/g, (_, local, name) => {
        if (!RADIX[name]) throw new Error(`Unknown Radix package: ${name}`)
        return `import { ${RADIX[name]} as ${local} } from "radix-ui";`
      })
      .replace('import type { LucideIcon } from "lucide-react";', 'import type { ComponentType, SVGProps } from "react";\ntype LucideIcon = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;')
  }
  for (const [from, to] of UNBRANDED[path.basename(file)] ?? []) {
    if (code.search(typeof from === "string" ? RegExp(RegExp.escape(from)) : from) === -1) {
      throw new Error(`${file} changed upstream; update UNBRANDED for: ${from}`)
    }
    code = code.replace(from, to)
  }
  if (file.endsWith("foundation.css")) {
    // This system's own components draw their focus ring with utilities and
    // turn the outline off; leave those alone.
    code = code.replace(
      ":focus-visible:not(input:not(",
      ':focus-visible:not([class*="outline-none"], [class*="outline-hidden"], input:not('
    )
  }
  return fixArc(path.basename(file), swapIcons(file, code))
}

const written = new Map<string, string>()
for (const item of items.values()) {
  for (const file of item.files) {
    const target = file.target.replace(/^@components\/arc\//, "")
    if (target.startsWith("@") || target.includes("..")) {
      throw new Error(`Unexpected target: ${file.target}`)
    }
    written.set(target, transform(target, file.content))
  }
}
const license = (await get(`${ORIGIN}/license`))
  .replace(/<(script|style)[\s\S]*?<\/\1>/g, "")
  .replace(/<[^>]+>/g, "\n")
  .match(/Copyright \(c\) \d{4} [^\n]+/)?.[0]
if (!license) throw new Error("Arc's copyright line moved; check https://uiarc.dev/license")
written.set("LICENSE", `MIT License

${license}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`)
for (const file of ["theme.css", "lib/icons.tsx"]) {
  written.set(file, await Bun.file(path.join(OUT, file)).text())
}
// Only now that every file is ready: a failed sync leaves the folder alone.
await rm(OUT, { recursive: true, force: true })
for (const [target, content] of written) {
  const file = path.join(OUT, target)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, content)
}

/** "| `label` (required) | `string` | – | Text |" rows under each "### Part". */
function parseApi(markdown: string) {
  const section = markdown.match(/\n## API reference\n([\s\S]*?)(?=\n## )/)?.[1] ?? ""
  return section
    .split(/\n### /)
    .slice(1)
    .map((part) => {
      const [name, ...lines] = part.split("\n")
      const props = lines
        .filter((line) => line.startsWith("| ") && !/^\| (Prop|---)/.test(line))
        .map((line) =>
          line.slice(2, -2).split(/(?<!\\) \| /).map((cell) => cell.replace(/\\\|/g, "|").trim())
        )
        .map(([prop, type, defaultValue, description]) => [
          prop.replace(/`/g, ""),
          type.replace(/`/g, ""),
          defaultValue === "–" ? "" : defaultValue.replace(/`/g, ""),
          description ?? "",
        ])
      const description = lines.find((line) => line && !line.startsWith("|"))
      return { name: name.trim(), ...(description ? { description } : {}), props }
    })
}

const list = (markdown: string, heading: string) =>
  (markdown.match(new RegExp(`\\n## ${heading}\\n([\\s\\S]*?)(?=\\n## |$)`))?.[1] ?? "")
    .split("\n")
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2).trim())

/** One variant's part of a shared page, with its headings a level up. */
function variantOf(markdown: string, name: string) {
  const variant = markdown
    .split(/\n(?=## )/)
    .find((part) => part.startsWith("## Variant") && part.includes(`Registry id: \`${name}\``))
  if (!variant) throw new Error(`No variant for ${name}`)
  return `${variant.replace(/^##(#+ )/gm, "#$1")}\n## End\n`
}

const docs = await mapPool(documented, async (name) => {
  const block = items.get(name)!.type === "registry:block"
  const page = await get(
    `${ORIGIN}/components/${block ? "blocks/" : ""}${SHARED_PAGE[name] ?? name}/markdown`
  )
  const markdown = SHARED_PAGE[name] ? variantOf(page, name) : page
  const { title, description } = items.get(name)!
  const api = parseApi(markdown)
  // Arc's docs describe the blocks before UNBRANDED.
  const props = api[0]?.props ?? []
  const prop = (key: string) => props.find(([label]) => label === key)!
  if (name === "login-centered") {
    props.unshift(["brand", "ReactNode", "", "Your mark and name, at the top left."])
  }
  if (name === "site-footer") {
    prop("brand")[2] = '{ name: "Acme" }'
  }
  if (name === "logo-marquee") {
    prop("brands").splice(0, 4, "brands (required)", "LogoMarqueeBrand[]", "", "Marks to show.")
  }
  return [
    name,
    {
      title,
      description,
      use: list(markdown, "When to use"),
      avoid: list(markdown, "When not to use"),
      accessibility: list(markdown, "Accessibility"),
      api,
    },
  ] as const
})
await writeFile(API_FILE, `${JSON.stringify(Object.fromEntries(docs), null, 1)}\n`)

console.log(`${documented.length} components, ${written.size} files.`)
