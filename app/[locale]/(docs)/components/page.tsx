import { getTranslations } from "next-intl/server"

import { Catalog } from "@/components/docs/catalog/catalog"
import { DocHeader } from "@/components/docs/doc-page"
import { WideContent } from "@/components/docs/wide-content"
import { ClientMessages } from "@/i18n/client-messages"
import { getDocsText } from "@/lib/docs/docs-text"
import { arcBlocks, arcComponents } from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import { pageMetadata } from "@/lib/docs/page-metadata"
import { components } from "@/lib/docs/registry"

export const generateMetadata = () => pageMetadata("/components")

export default async function AllComponentsPage() {
  const t = await getTranslations("pages")
  // What each page is about, by its path.
  const descriptions = Object.fromEntries(
    await Promise.all(
      [...components, ...arcComponents, ...arcBlocks, ...beuiComponents].map(async ({ slug, description }) => {
        const text = await getDocsText("components", slug)
        return [`/components/${slug}`, text(description)]
      })
    )
  )

  return (
    <WideContent>
      <DocHeader
        title={t("/components.title")}
        description={t("/components.description")}
        className="pb-8"
      />
      <ClientMessages also={["catalog"]}>
        <Catalog descriptions={descriptions} />
      </ClientMessages>
    </WideContent>
  )
}
