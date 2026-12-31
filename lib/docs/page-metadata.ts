import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"

import type { NamedPage } from "@/lib/docs/registry"

/** The browser tab and link previews of a page, in the reader's language. */
export async function pageMetadata(href: NamedPage): Promise<Metadata> {
  const t = await getTranslations("pages")

  return { title: t(`${href}.title`), description: t(`${href}.description`) }
}
