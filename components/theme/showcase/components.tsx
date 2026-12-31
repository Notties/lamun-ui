"use client"

import * as React from "react"
import { CloseIcon, MagnifierIcon } from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { ShowcaseFrame } from "@/components/theme/showcase/frame"
import {
  OverviewCell,
  type OverviewContent,
} from "@/components/theme/showcase/overview/cell"
import { displayCells } from "@/components/theme/showcase/overview/display"
import { inputCells } from "@/components/theme/showcase/overview/inputs"
import { Masonry, MasonryItem } from "@/components/theme/showcase/overview/masonry"
import { navigationCells } from "@/components/theme/showcase/overview/navigation"
import { overlayCells } from "@/components/theme/showcase/overview/overlays"
import { utilityCells } from "@/components/theme/showcase/overview/utility"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { navFolderId } from "@/lib/docs/nav"
import { componentCategories, components, type ComponentCategory } from "@/lib/docs/registry"
import { matches } from "@/lib/docs/search"
import { searchWords } from "@/lib/docs/search-words"

const cells: Record<string, OverviewContent> = {
  ...inputCells,
  ...displayCells,
  ...navigationCells,
  ...overlayCells,
  ...utilityCells,
}

const filters = ["all", ...componentCategories] as const

const inCategory = (category: ComponentCategory | "all") =>
  components.filter((entry) => category === "all" || entry.category === category)

// Every component in the registry, grouped like the docs sidebar. A category
// filter and a name search narrow it down; cards sit in a masonry grid, so
// each is only as tall as its examples.
function ComponentsShowcase() {
  const t = useTranslations("theme.overview")
  const groupName = useTranslations("nav.groups")
  const [category, setCategory] = React.useState<ComponentCategory | "all">("all")
  const [query, setQuery] = React.useState("")
  const visible = inCategory(category).filter((entry) =>
    matches(entry.title, query, searchWords[`/components/${entry.slug}`])
  )

  const clear = () => {
    setQuery("")
    setCategory("all")
  }

  return (
    <ShowcaseFrame className="block h-auto">
      <div className="flex flex-col gap-8 p-5 @2xl:p-8">
        <div className="flex flex-col gap-3 @3xl:flex-row @3xl:items-center @3xl:justify-between">
          <div
            role="group"
            aria-label={t("category")}
            className="-mx-1 flex gap-1 overflow-x-auto px-1 fade-edges [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filters.map((filter) => (
              <Button
                key={filter}
                variant="ghost"
                size="sm"
                aria-pressed={category === filter}
                onClick={() => setCategory(filter)}
                className="shrink-0 text-muted-foreground aria-pressed:bg-accent aria-pressed:text-foreground"
              >
                {filter === "all" ? t("all") : groupName(navFolderId(filter))}
                <span className="text-xs text-muted-foreground tabular-nums">
                  {inCategory(filter).length}
                </span>
              </Button>
            ))}
          </div>
          <InputGroup className="@3xl:w-56">
            <InputGroupAddon>
              <MagnifierIcon />
            </InputGroupAddon>
            <InputGroupInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("find")}
              aria-label={t("find")}
            />
            {query && (
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  size="icon-xs"
                  aria-label={t("clear")}
                  onClick={() => setQuery("")}
                >
                  <CloseIcon />
                </InputGroupButton>
              </InputGroupAddon>
            )}
          </InputGroup>
        </div>

        {visible.length === 0 ? (
          <Empty className="py-10">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <MagnifierIcon />
              </EmptyMedia>
              <EmptyTitle>{t("empty", { query: query.trim() })}</EmptyTitle>
              <EmptyDescription>
                {category === "all"
                  ? t("shorter")
                  : t("notInGroup", { group: groupName(navFolderId(category)) })}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" size="sm" onClick={clear}>
                {t("clear")}
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          componentCategories.map((section) => {
            const entries = visible.filter((entry) => entry.category === section)
            if (entries.length === 0) {
              return null
            }
            const headingId = `ov-${section.toLowerCase()}`

            return (
              <section
                key={section}
                aria-labelledby={headingId}
                className="flex flex-col gap-3"
              >
                <h3
                  id={headingId}
                  className="flex items-baseline gap-2 text-sm font-medium"
                >
                  {groupName(navFolderId(section))}
                  <span className="text-xs font-normal text-muted-foreground">
                    {entries.length}
                  </span>
                </h3>
                <Masonry className="grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-3 @6xl:grid-cols-4">
                  {entries.map((entry) =>
                    cells[entry.slug] ? (
                      <MasonryItem key={entry.slug}>
                        <OverviewCell entry={entry}>{cells[entry.slug].content}</OverviewCell>
                      </MasonryItem>
                    ) : null
                  )}
                </Masonry>
              </section>
            )
          })
        )}
      </div>
    </ShowcaseFrame>
  )
}

export { ComponentsShowcase }
