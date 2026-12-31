import { getTranslations } from "next-intl/server"

import { DocHeader } from "@/components/docs/doc-page"
import { ThemeCustomizer } from "@/components/theme/theme-customizer"
import { ClientMessages } from "@/i18n/client-messages"
import { readCssTokens } from "@/lib/docs/css-tokens"
import { pageMetadata } from "@/lib/docs/page-metadata"

export const generateMetadata = () => pageMetadata("/theme")

export default async function ThemePage() {
  const t = await getTranslations("pages")
  const cssTokens = await readCssTokens()

  return (
    <>
      <DocHeader title={t("/theme.title")} description={t("/theme.description")} />
      <ClientMessages also={["theme"]}>
        <ThemeCustomizer cssTokens={cssTokens} />
      </ClientMessages>
    </>
  )
}
