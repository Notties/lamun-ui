"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { MagnifierIcon } from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import SegmentedControl from "@/components/arc/segmented-control/segmented-control"
import { CatalogPreview } from "@/components/docs/catalog/catalog-preview"
import { FilterInput } from "@/components/docs/filter-input"
import { usePageName } from "@/components/docs/use-page-name"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Link } from "@/i18n/navigation"
import {
  catalog,
  catalogKinds,
  catalogView,
  type CatalogEntry,
  type CatalogView,
} from "@/lib/docs/catalog"
import { matches } from "@/lib/docs/search"
import { searchWords } from "@/lib/docs/search-words"

const kinds = ["all", ...catalogKinds] as const

const ofKind = (kind: CatalogView["kind"]) =>
  catalog.filter((entry) => kind === "all" || entry.kind === kind)

// Everything in the system as cards that show it, by kind. A tab and a search
// by name narrow it down; so does the address (`?show=marketing`), which the
// breadcrumbs link to and the tabs keep up to date.
function Catalog({
  descriptions,
}: {
  /** What each page is about, by its path. */
  descriptions: Record<string, string>
}) {
  const t = useTranslations("catalog")
  const groupName = useTranslations("nav.groups")
  const pageName = usePageName()
  const [{ kind, group }, setView] = React.useState<CatalogView>({ kind: "all" })
  const [query, setQuery] = React.useState("")
  const visible = ofKind(kind).filter(
    (entry) =>
      (!group || entry.group === group) &&
      matches(pageName(entry), query, searchWords[entry.href])
  )
  const tabs = kinds.map((value) => ({
    value,
    label: value === "all" ? t("all") : groupName(value),
    accessory: (
      <span className="text-muted-foreground tabular-nums">{ofKind(value).length}</span>
    ),
  }))

  const showKind = (next: string) => {
    setView(catalogView(next))
    window.history.replaceState(
      null,
      "",
      next === "all" ? window.location.pathname : `?show=${next}`
    )
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Its own boundary, so the cards stay in the prerendered page. */}
      <React.Suspense fallback={null}>
        <ViewFromAddress onChange={setView} />
      </React.Suspense>
      <div className="flex flex-col gap-3 @3xl:flex-row @3xl:items-center @3xl:justify-between">
        <div className="max-w-full min-w-0">
          <SegmentedControl label={t("show")} options={tabs} value={kind} onValueChange={showKind} />
        </div>
        <FilterInput
          value={query}
          onValueChange={setQuery}
          label={t("search")}
          clearLabel={t("clear")}
          className="@3xl:w-64"
        />
      </div>

      <p role="status" className="sr-only">
        {t("count", { count: visible.length })}
      </p>

      {visible.length === 0 && (
        <Empty className="py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MagnifierIcon />
            </EmptyMedia>
            <EmptyTitle>{t("empty", { query: query.trim() })}</EmptyTitle>
            <EmptyDescription>
              {kind === "all"
                ? t("shorter")
                : t("notInGroup", { group: groupName(group ?? kind) })}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery("")
                showKind("all")
              }}
            >
              {t("clear")}
            </Button>
          </EmptyContent>
        </Empty>
      )}

      {catalogKinds.map((section) => {
        const entries = visible.filter((entry) => entry.kind === section)
        if (entries.length === 0) {
          return null
        }
        const headingId = `catalog-${section}`

        return (
          <section key={section} aria-labelledby={headingId} className="flex flex-col gap-4">
            <div className="flex h-8 items-center justify-between gap-3">
              <h2 id={headingId} className="text-base font-medium">
                {groupName(group ?? section)}
              </h2>
              {group && (
                <Button variant="ghost" size="sm" onClick={() => showKind(section)}>
                  {t("showAll", { group: groupName(section) })}
                </Button>
              )}
            </div>
            <ul className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3">
              {entries.map((entry) => (
                <CatalogCard
                  key={entry.href}
                  entry={entry}
                  description={descriptions[entry.href]}
                />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

// Follows the address: a breadcrumb opens a group, "All components" in the
// sidebar goes back to everything. Before paint, so the full list never flashes.
function ViewFromAddress({ onChange }: { onChange: (view: CatalogView) => void }) {
  const show = useSearchParams().get("show")
  React.useLayoutEffect(() => onChange(catalogView(show)), [show, onChange])
  return null
}

function CatalogCard({ entry, description }: { entry: CatalogEntry; description: string }) {
  const pageName = usePageName()

  return (
    <li className="relative flex min-w-0 flex-col rounded-2xl border bg-card p-1.5 transition-[border-color] duration-(--press-dur) hover:border-input has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus">
      <CatalogPreview entry={entry} />
      <div className="flex flex-col gap-0.5 px-2.5 pt-3 pb-2.5">
        {/* The link covers the card; the preview can hold links of its own,
            so it can't be inside this one. */}
        <h3 className="text-sm font-medium">
          <Link href={entry.href} className="outline-none after:absolute after:inset-0">
            {pageName(entry)}
          </Link>
        </h3>
        <p className="truncate text-sm text-muted-foreground">{description}</p>
      </div>
    </li>
  )
}

export { Catalog }
