import { useTranslations } from "next-intl"

import { ColorSwatch, SwatchGrid } from "@/components/docs/color-swatch"
import { DocHeader, DocSection, textTags } from "@/components/docs/doc-page"
import { Badge } from "@/components/ui/badge"
import { pageMetadata } from "@/lib/docs/page-metadata"

export const generateMetadata = () => pageMetadata("/foundations/colors")

// What each token is for is in messages/*.json, under `colors.tokens`.
const groups = [
  {
    id: "surfaces",
    name: "surfaces",
    kind: "fill",
    tokens: [
      "background",
      "card",
      "muted",
      "sidebar",
      "secondary",
      "accent",
      "input-background",
      "overlay",
    ],
  },
  {
    id: "text-icons",
    name: "text",
    kind: "text",
    tokens: [
      "foreground",
      "muted-foreground",
      "faint-foreground",
      "sidebar-foreground",
      "icon",
    ],
  },
  {
    id: "lines",
    name: "lines",
    kind: "fill",
    tokens: ["border", "input", "switch-background", "scrollbar"],
  },
  {
    id: "action-status",
    name: "status",
    kind: "fill",
    tokens: [
      "primary",
      "primary-hover",
      "link",
      "destructive",
      "info",
      "success",
      "warning",
      "subtle",
    ],
  },
] as const

const tags = [
  "gray",
  "brown",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "pink",
  "red",
] as const

export default function ColorsPage() {
  const t = useTranslations("colors")
  const pages = useTranslations("pages")

  return (
    <>
      <DocHeader
        trail={["foundations"]}
        title={pages("/foundations/colors.title")}
        description={t("lead")}
      />

      <DocSection id="using-tokens" title={t("using.title")}>
        <p className="text-sm leading-relaxed">{t.rich("using.body", textTags("/theme"))}</p>
      </DocSection>

      {groups.map((group) => (
        <DocSection
          key={group.id}
          id={group.id}
          title={t(`${group.name}.title`)}
          description={t(`${group.name}.description`)}
        >
          <SwatchGrid>
            {group.tokens.map((token) => (
              <ColorSwatch
                key={token}
                token={token}
                usage={t(`tokens.${token}`)}
                kind={group.kind}
              />
            ))}
          </SwatchGrid>
        </DocSection>
      ))}

      <DocSection id="tag-palette" title={t("tags.title")} description={t("tags.description")}>
        <div className="mb-6 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant={tag}>
              {t(`tags.names.${tag}`)}
            </Badge>
          ))}
        </div>
        <SwatchGrid className="sm:grid-cols-3">
          {tags.map((tag) => (
            <ColorSwatch
              key={tag}
              token={`tag-${tag}`}
              usage={t("tags.pair", { token: `tag-${tag}-foreground` })}
            />
          ))}
        </SwatchGrid>
      </DocSection>
    </>
  )
}
