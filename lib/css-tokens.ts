/**
 * CSS custom properties declared in a stylesheet, by name. The first
 * declaration of a name wins (later ones are overrides), and multi-line
 * values are joined onto one line.
 */
export function parseCssTokens(css: string): Record<string, string> {
  const tokens: Record<string, string> = {}
  const source = css.replace(/\/\*[\s\S]*?\*\//g, "")
  for (const [, name, value] of source.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)) {
    tokens[name] ??= value.replace(/\s+/g, " ").trim()
  }
  return tokens
}
