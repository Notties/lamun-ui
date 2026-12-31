import {
  createCssVariablesTheme,
  createHighlighterCore,
  type HighlighterCore,
  type ShikiTransformer,
} from "shiki/core"
import { createOnigurumaEngine } from "shiki/engine/oniguruma"

/** The languages the hub highlights; anything else is plain text. */
export const highlightLanguages = [
  "typescript",
  "tsx",
  "javascript",
  "sql",
  "shellscript",
  "yaml",
  "ini",
  "prisma",
]

// Token colors are CSS variables that app/globals.css maps to design tokens,
// so highlighted code follows the theme.
const theme = createCssVariablesTheme({
  name: "hub",
  variablePrefix: "--shiki-",
  variableDefaults: {},
  fontStyle: true,
})

/** The theme's color variables and the short class each token gets instead (app/globals.css colors them). */
export const tokenClasses: Record<string, string> = {
  "--shiki-token-keyword": "k",
  "--shiki-token-constant": "c",
  "--shiki-token-string": "s",
  "--shiki-token-string-expression": "e",
  "--shiki-token-comment": "m",
  "--shiki-token-function": "f",
  "--shiki-token-parameter": "p",
  "--shiki-token-punctuation": "u",
  "--shiki-token-link": "l",
  "--shiki-token-inserted": "i",
  "--shiki-token-deleted": "d",
  "--shiki-token-changed": "g",
}

const fontClasses: Record<string, string> = {
  "font-style:italic": "it",
  "font-weight:bold": "b",
  "text-decoration:underline": "ul",
}

// A class per token instead of an inline style: code is the bulk of the
// guide's pages, and a class is a third of the bytes. Text in the default
// color drops its style and inherits the pre's.
const classTokens: ShikiTransformer = {
  pre(node) {
    delete node.properties.style
  },
  span(node) {
    const style = node.properties.style
    if (typeof style !== "string") return
    delete node.properties.style
    const classes: string[] = []
    const rest: string[] = []
    for (const declaration of style.split(";").filter(Boolean)) {
      const color = /^color:var\((--shiki-[a-z-]+)\)$/.exec(declaration)
      if (color?.[1] === "--shiki-foreground") continue
      const name = color ? tokenClasses[color[1]] : fontClasses[declaration]
      if (name) classes.push(name)
      else rest.push(declaration)
    }
    if (rest.length) node.properties.style = rest.join(";")
    if (classes.length) this.addClassToHast(node, classes)
  },
}

let highlighter: Promise<HighlighterCore> | null = null

function getHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [theme],
    langs: [
      import("@shikijs/langs/typescript"),
      import("@shikijs/langs/tsx"),
      import("@shikijs/langs/javascript"),
      import("@shikijs/langs/sql"),
      import("@shikijs/langs/shellscript"),
      import("@shikijs/langs/yaml"),
      import("@shikijs/langs/ini"),
      import("@shikijs/langs/prisma"),
    ],
    // Shiki's reference engine (WebAssembly, inlined by shiki/wasm). Its
    // JavaScript engine tokenizes differently under Bun, where tests run,
    // than under Node, where Next builds the pages.
    engine: createOnigurumaEngine(import("shiki/wasm")),
  })
  return highlighter
}

/** `code` as Shiki's <pre class="shiki">, its tokens classed for app/globals.css to color. */
export async function highlightToHtml(code: string, lang: string) {
  return (await getHighlighter()).codeToHtml(code, {
    lang: highlightLanguages.includes(lang) ? lang : "text",
    theme: "hub",
    transformers: [classTokens],
  })
}
