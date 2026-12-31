import { useLocale, useTranslations } from "next-intl"
import { getTranslations } from "next-intl/server"

import { DocHeader, DocSection, textTags } from "@/components/docs/doc-page"
import { HighlightedCodeBlock } from "@/components/docs/highlighted-code-block"
import { PageLinks } from "@/components/docs/page-links"
import { StructuredData } from "@/components/docs/structured-data"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Link } from "@/i18n/navigation"
import { arcBlocks, arcCategories, arcComponents } from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import { navFolderId } from "@/lib/docs/nav"
import { pageMetadata } from "@/lib/docs/page-metadata"
import { components, foundations, type NavLink } from "@/lib/docs/registry"
import { aboutSite } from "@/lib/docs/structured-data"
import { siteConfig } from "@/lib/site"

export async function generateMetadata() {
  const t = await getTranslations("metadata")

  // "Overview" says enough in the menu, not in a list of search results.
  return pageMetadata("/", {
    title: { absolute: `${siteConfig.name}: ${t("home")}` },
    description: t("description"),
  })
}

const principles = ["quiet", "accent", "soft", "languages"] as const

/** What the site is built with, and where to read about each. */
const stack = [
  { name: "shadcn" },
  { name: "arc", href: "https://uiarc.dev" },
  { name: "icons", href: "https://solar-icons.dev" },
  { name: "tailwind", href: "/theme" },
  { name: "next" },
  { name: "languages", href: "https://next-intl.dev" },
] as const

const steps = ["add", "lint", "metrics", "document", "translate"] as const

const usage = `import { AddIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"

export function NewPageButton() {
  return (
    <Button>
      <AddIcon data-icon="inline-start" />
      New page
    </Button>
  )
}`

const componentLink = ({ slug, title, icon }: (typeof arcComponents)[number] | (typeof components)[number]): NavLink => ({
  href: `/components/${slug}`,
  title,
  icon,
})

export default function OverviewPage() {
  const t = useTranslations("overview")
  const pages = useTranslations("pages")
  const groupName = useTranslations("nav.groups")
  const about = useTranslations("metadata")

  return (
    <>
      <StructuredData data={aboutSite(useLocale(), about("description"))} />
      <DocHeader title={siteConfig.name} description={pages("/.description")} />

      <DocSection id="principles" title={t("principles.title")}>
        <div className="grid gap-3 sm:grid-cols-2">
          {principles.map((principle) => (
            <Card key={principle} size="sm">
              <CardHeader>
                <CardTitle>{t(`principles.${principle}.title`)}</CardTitle>
                <CardDescription className="text-sm">
                  {t(`principles.${principle}.description`)}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </DocSection>

      <DocSection id="stack" title={t("stack.title")}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed marker:text-faint-foreground">
          {stack.map((part) => (
            <li key={part.name}>
              {t.rich(`stack.${part.name}`, textTags("href" in part ? part.href : undefined))}
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection id="usage" title={t("usage.title")} description={t("usage.description")}>
        <HighlightedCodeBlock code={usage} lang="tsx" />
      </DocSection>

      <DocSection id="adding-a-component" title={t("adding.title")}>
        <ol className="flex list-decimal flex-col gap-3 pl-5 text-sm leading-relaxed marker:text-faint-foreground">
          {steps.map((step) => (
            <li key={step}>{t.rich(`adding.${step}`, textTags())}</li>
          ))}
        </ol>
      </DocSection>

      <DocSection id="foundations" title={t("foundations")}>
        <div className="grid gap-3 sm:grid-cols-2">
          {foundations.map(({ slug, icon: Icon }) => (
            <Link
              key={slug}
              href={`/foundations/${slug}`}
              className="rounded-lg transition-colors hover:bg-accent"
            >
              <Card size="sm" className="bg-transparent">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Icon className="size-4 text-icon" />
                    {pages(`/foundations/${slug}.title`)}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {pages(`/foundations/${slug}.description`)}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="core-components"
        title={t("core.title")}
        description={t.rich("core.description", {
          ...textTags("/components"),
          count: components.length,
        })}
      >
        <PageLinks links={components.map(componentLink)} />
      </DocSection>

      <DocSection
        id="from-uiarc"
        title={t("arc.title")}
        description={t("arc.description", { count: arcComponents.length })}
      >
        <div className="flex flex-col gap-6">
          {arcCategories.map((category) => (
            <div key={category} className="flex flex-col gap-2">
              <h3 className="text-xs font-medium text-muted-foreground">
                {groupName(navFolderId(category))}
              </h3>
              <PageLinks
                links={arcComponents
                  .filter((component) => component.category === category)
                  .map(componentLink)}
              />
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="from-beui"
        title={t("beui.title")}
        description={t.rich("beui.description", {
          ...textTags("/foundations/sound"),
          count: beuiComponents.length,
        })}
      >
        <PageLinks links={beuiComponents.map(componentLink)} />
      </DocSection>

      <DocSection
        id="blocks"
        title={t("blocks.title")}
        description={t("blocks.description", { count: arcBlocks.length })}
      >
        <PageLinks links={arcBlocks.map(componentLink)} />
      </DocSection>
    </>
  )
}
