import {
  BellIcon as BellBoldIcon,
  HomeIcon as HomeBoldIcon,
  StarIcon as StarBoldIcon,
  UsersGroupRoundedIcon as UsersBoldIcon,
} from "@solar-icons/react/bold"
import {
  BellIcon,
  HomeIcon,
  StarIcon,
  UsersGroupRoundedIcon,
} from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { DocHeader, DocSection, textTags } from "@/components/docs/doc-page"
import { HighlightedCodeBlock } from "@/components/docs/highlighted-code-block"
import { IconGrid } from "@/components/docs/icon-grid"
import { pageMetadata } from "@/lib/docs/page-metadata"

export const generateMetadata = () => pageMetadata("/foundations/icons")

const usage = `import { StarIcon as StarBoldIcon } from "@solar-icons/react/bold"
import { StarIcon } from "@solar-icons/react/linear"

<StarIcon className="size-5 text-icon" />  // 20px, icon gray
<StarBoldIcon />                           // solid style
<StarIcon strokeWidth={2} />               // heavier line`

const sizes = [
  { size: "size-4", px: 16 },
  { size: "size-4.5", px: 18 },
  { size: "size-6", px: 24 },
] as const

const styles = [
  [HomeIcon, HomeBoldIcon],
  [BellIcon, BellBoldIcon],
  [StarIcon, StarBoldIcon],
  [UsersGroupRoundedIcon, UsersBoldIcon],
]

export default function IconsPage() {
  const t = useTranslations("icons")
  const pages = useTranslations("pages")

  return (
    <>
      <DocHeader
        trail={["foundations"]}
        title={pages("/foundations/icons.title")}
        description={t.rich("lead", textTags("https://solar-icons.dev"))}
      />

      <DocSection id="usage" title={t("usage.title")} description={t("usage.description")}>
        <HighlightedCodeBlock code={usage} lang="tsx" />
      </DocSection>

      <DocSection id="sizes" title={t("sizes.title")}>
        <div className="grid gap-3 sm:grid-cols-3">
          {sizes.map((item) => (
            <div
              key={item.px}
              className="flex flex-col items-start gap-3 rounded-lg p-4 ring-1 ring-border"
            >
              <HomeIcon className={`${item.size} text-icon`} />
              <div className="text-xs leading-relaxed">
                <p className="text-sm font-medium">{item.px}px</p>
                <p className="font-mono text-muted-foreground">{item.size}</p>
                <p className="text-muted-foreground">{t(`sizes.${item.px}`)}</p>
              </div>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="styles"
        title={t("styles.title")}
        description={t.rich("styles.description", textTags())}
      >
        <div className="flex flex-wrap gap-8 text-icon">
          {styles.map(([LinearIcon, BoldIcon], index) => (
            <div key={index} className="flex items-center gap-3">
              <LinearIcon className="size-6" />
              <BoldIcon className="size-6 text-foreground" />
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="common-icons"
        title={t("common.title")}
        description={t("common.description")}
      >
        <IconGrid />
      </DocSection>

      <DocSection
        id="license"
        title={t("license.title")}
        description={t.rich(
          "license.description",
          textTags("https://creativecommons.org/licenses/by/4.0/")
        )}
      />
    </>
  )
}
