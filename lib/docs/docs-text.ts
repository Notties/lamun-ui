import { getLocale } from "next-intl/server"

/**
 * Translates the text of a component or foundation page, or the changelog.
 *
 * The English is in the code: registry.ts, examples.ts, foundations.ts,
 * motion.ts and changelog.ts, and arc-api.json, which the sync rewrites. The Thai is in
 * messages/docs/th/<kind>/<slug>.json, each text under the English it stands for.
 * So a text that changed, or that a sync brought, shows in English until its
 * Thai is written; docs-text.test.ts lists those.
 */
export async function getDocsText(kind: "components" | "foundations" | "pages", slug: string) {
  const locale = await getLocale()
  const texts: Record<string, string> =
    locale === "en"
      ? {}
      : await import(`@/messages/docs/${locale}/${kind}/${slug}.json`).then(
          (file) => file.default,
          // A new page, before its file is written.
          () => ({})
        )

  return (english: string) => texts[english] ?? english
}
