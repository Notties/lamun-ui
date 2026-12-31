"use client"

import * as React from "react"
import { PanelRightIcon } from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { toggleAside, useAsideOpen } from "@/components/docs/aside-state"
import { usePageSections } from "@/components/docs/page-sections"
import { PATH_WITHOUT_ASIDE } from "@/components/docs/sidebar-state"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { usePathname } from "@/i18n/navigation"

/** The overview of everything is one wide grid with its own tabs. */
const withoutAside = (pathname: string | null) => pathname === PATH_WITHOUT_ASIDE

// The table of contents on the right of a page. Below 1280px there's no room
// beside the page, so its button opens it as a sheet instead.
function DocsAside() {
  const pathname = usePathname()

  if (withoutAside(pathname)) {
    // Says that there's none: until there's something here, the page keeps its room (app/globals.css).
    return <span hidden />
  }

  return (
    <AsideFrame>
      <TableOfContents pathname={pathname} />
    </AsideFrame>
  )
}

/** The panel's place; empty until the path is known, so the page doesn't move. */
function AsideFrame({ children }: { children?: React.ReactNode }) {
  return (
    <aside
      data-docs-aside
      className="sticky top-0 hidden h-svh w-66 shrink-0 overflow-hidden border-l bg-background transition-[width] duration-(--sidebar-duration,250ms) ease-(--panel-ease) motion-reduce:transition-none xl:block"
    >
      {/* As wide as the open panel, so nothing rewraps while it closes. */}
      <div className="no-scrollbar h-full w-66 overflow-y-auto px-3.5 py-5 fade-edges">
        {children}
      </div>
    </aside>
  )
}

function AsideTrigger() {
  const pathname = usePathname()
  const open = useAsideOpen()
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const t = useTranslations("toc")

  if (withoutAside(pathname)) {
    return null
  }

  return (
    <>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={t("title")}
        aria-expanded={open}
        className="text-icon hover:text-foreground max-xl:hidden"
        onClick={toggleAside}
      >
        <PanelRightIcon />
      </Button>
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t("title")}
            className="text-icon hover:text-foreground xl:hidden"
          >
            <PanelRightIcon />
          </Button>
        </SheetTrigger>
        <SheetContent className="w-72">
          <SheetHeader className="sr-only">
            <SheetTitle>{t("title")}</SheetTitle>
            <SheetDescription>{t("description")}</SheetDescription>
          </SheetHeader>
          <div className="overflow-y-auto px-3.5 py-5 fade-edges">
            <TableOfContents pathname={pathname} onNavigate={() => setSheetOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}

function TableOfContents({
  pathname,
  onNavigate,
}: {
  pathname: string
  onNavigate?: () => void
}) {
  const { sections, activeId } = usePageSections(pathname)
  const t = useTranslations("toc")

  if (sections.length === 0) {
    return null
  }

  // A section click scrolls the page there smoothly and keeps the link in
  // the address bar; clicks with a modifier key, such as a new tab, are the
  // browser's.
  function goToSection(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const section = document.getElementById(id)
    if (
      !section ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    window.history.replaceState(null, "", `#${id}`)
    onNavigate?.()
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
  }

  return (
    <nav aria-label={t("title")}>
      <p className="px-2 pb-2 text-xs font-medium text-muted-foreground">{t("title")}</p>
      <ul className="flex flex-col gap-px">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              data-active={section.id === activeId || undefined}
              aria-current={section.id === activeId ? "location" : undefined}
              onClick={(event) => goToSection(event, section.id)}
              className="relative flex h-7.5 items-center rounded-(--radius-row) px-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:z-1 data-active:bg-secondary data-active:text-foreground"
            >
              <span className="truncate">{section.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export { AsideFrame, AsideTrigger, DocsAside }
