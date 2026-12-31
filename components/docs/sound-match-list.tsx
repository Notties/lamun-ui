"use client"

import * as React from "react"
import { useTranslations } from "next-intl"

import { FilterInput } from "@/components/docs/filter-input"
import { SoundMatches } from "@/components/docs/sound-matches"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { componentSounds } from "@/lib/docs/component-sounds"
import { navSections } from "@/lib/docs/nav"
import type { NavLink } from "@/lib/docs/registry"
import { matches } from "@/lib/docs/search"
import { searchWords } from "@/lib/docs/search-words"

const soundsOf = (href: string) => componentSounds[href.split("/").at(-1)!]

/** The sidebar's groups, with the pages of each that make a sound. */
const groups = navSections
  .flatMap(({ id, icon, links = [], folders = [] }) => [{ id, icon, links }, ...folders])
  .map((group) => ({ ...group, links: group.links.filter(({ href }) => soundsOf(href)) }))
  .filter(({ links }) => links.length > 0)

/** Every component with a sound, by group. A search by its name, a sound or a moment narrows it down. */
function SoundMatchList() {
  const t = useTranslations("sound")
  const groupName = useTranslations("nav.groups")
  const [query, setQuery] = React.useState("")

  const wordsOf = (href: string) =>
    [searchWords[href], ...soundsOf(href).flatMap(([moment, sound]) => [sound, t(`moments.${moment}`)])].join(" ")
  const visible = groups
    .map((group) => ({
      ...group,
      links: group.links.filter(({ href, title = "" }) => matches(title, query, wordsOf(href))),
    }))
    .filter(({ links }) => links.length > 0)
  const count = visible.reduce((sum, { links }) => sum + links.length, 0)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <FilterInput
          value={query}
          onValueChange={setQuery}
          label={t("match.search")}
          clearLabel={t("match.clear")}
          className="w-full @xl:w-80"
        />
        <p role="status" className="text-sm text-muted-foreground tabular-nums">
          {t("match.count", { count })}
        </p>
      </div>

      {count === 0 && (
        <div className="flex flex-col items-center gap-3 py-12 text-sm text-muted-foreground">
          <p>{t("match.empty", { query: query.trim() })}</p>
          <Button variant="outline" size="sm" onClick={() => setQuery("")}>
            {t("match.clear")}
          </Button>
        </div>
      )}

      {visible.map(({ id, icon: Icon, links }) => (
        <section
          key={id}
          aria-labelledby={`match-${id}`}
          // Drawn once it's near. The padding keeps room for an outline, which is cut at its edge.
          className="-m-1 flex flex-col gap-3 p-1 [contain-intrinsic-size:auto_40rem] [content-visibility:auto]"
        >
          <h3 id={`match-${id}`} className="flex items-center gap-2 text-sm font-medium">
            <Icon className="size-4 text-icon" />
            {groupName(id)}
            <span className="font-normal text-muted-foreground tabular-nums">{links.length}</span>
          </h3>
          {/* Columns, not a grid: the cards are of different heights and close up. */}
          <ul className="gap-3 @xl:columns-2 @4xl:columns-3">
            {links.map((link) => (
              <MatchCard key={link.href} {...link} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function MatchCard({ href, title, icon: Icon }: NavLink) {
  return (
    <li className="mb-3 break-inside-avoid rounded-2xl bg-muted p-1.5">
      <Link
        href={href}
        className="group/name flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium pointer-coarse:h-11"
      >
        <Icon className="size-4.5 shrink-0 text-icon transition-colors group-hover/name:text-foreground" />
        <span className="truncate underline-offset-4 group-hover/name:underline">{title}</span>
      </Link>
      <SoundMatches matches={soundsOf(href)} />
    </li>
  )
}

export { SoundMatchList }
