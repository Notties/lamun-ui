import type * as React from "react"
import { getFormatter, getTranslations } from "next-intl/server"

import { DocHeader, DocSection, RichText } from "@/components/docs/doc-page"
import { PageLinks } from "@/components/docs/page-links"
import { Badge } from "@/components/ui/badge"
import { changeKinds, releaseId, releases, type ChangeKind } from "@/lib/docs/changelog"
import { getDocsText } from "@/lib/docs/docs-text"
import { pageMetadata } from "@/lib/docs/page-metadata"
import { docLinks } from "@/lib/docs/registry"

export const generateMetadata = () => pageMetadata("/changelog")

const kindVariants: Record<ChangeKind, React.ComponentProps<typeof Badge>["variant"]> = {
  new: "green",
  changed: "blue",
  fixed: "orange",
  removed: "gray",
}

const numbers = ["minor", "patch", "major"] as const

export default async function ChangelogPage() {
  const t = await getTranslations("changelog")
  const pages = await getTranslations("pages")
  const text = await getDocsText("pages", "changelog")
  const format = await getFormatter()
  const day = (date: string) => format.dateTime(new Date(date), { dateStyle: "long" })
  const [current] = releases

  return (
    <>
      <DocHeader
        title={pages("/changelog.title")}
        description={t("lead", { version: current.version, date: day(current.date) })}
      />

      {releases.map(({ version, date, title, summary, changes, pages: seen = [] }) => (
        <DocSection
          key={version}
          id={releaseId(version)}
          title={`${version} · ${text(title)}`}
          description={
            <>
              <span className="mb-1.5 flex items-center gap-2 text-xs">
                <time dateTime={date}>{day(date)}</time>
                {version === current.version && <Badge variant="info">{t("current")}</Badge>}
              </span>
              {text(summary)}
            </>
          }
        >
          <div className="flex flex-col">
            {changeKinds.map((kind) => {
              const items = changes[kind]

              return (
                items && (
                  <div
                    key={kind}
                    className="grid gap-2 border-b py-4 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[6rem_1fr] sm:gap-6"
                  >
                    <h3>
                      <Badge variant={kindVariants[kind]}>{t(`kinds.${kind}`)}</Badge>
                    </h3>
                    <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed marker:text-faint-foreground">
                      {items.map((item) => (
                        <li key={item}>
                          <RichText text={text(item)} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )
            })}
          </div>
          {seen.length > 0 && (
            <div className="mt-5 grid gap-2 sm:grid-cols-[6rem_1fr] sm:gap-6">
              <h3 className="text-xs leading-8 text-muted-foreground">{t("seeIt")}</h3>
              <PageLinks links={docLinks.filter((link) => seen.includes(link.href))} />
            </div>
          )}
        </DocSection>
      ))}

      <DocSection id="numbers" title={t("numbers.title")}>
        <ul className="flex max-w-2xl list-disc flex-col gap-2 pl-5 text-sm text-muted-foreground marker:text-faint-foreground">
          {numbers.map((rule) => (
            <li key={rule}>{t(`numbers.${rule}`)}</li>
          ))}
        </ul>
      </DocSection>
    </>
  )
}
