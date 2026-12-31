"use client"

import * as React from "react"

import { activeSection } from "@/lib/docs/sections"

export type PageSection = { id: string; title: string }

// A section is being read once its top passes this line: below the 52px
// header, past where a click scrolls it to (its 64px scroll margin).
const ACTIVE_LINE = 96

/** The current page's sections as they are in the document. */
function sectionElements() {
  const content = document.querySelector("[data-docs-content]")
  return (
    Array.from(content?.querySelectorAll<HTMLElement>("[data-section]") ?? [])
      // Next keeps visited pages mounted but hidden; skip their sections.
      .filter((section) => section.getClientRects().length > 0)
  )
}

const readSections = (): PageSection[] =>
  sectionElements().map(({ id, dataset }) => ({ id, title: dataset.section ?? "" }))

function sameSections(a: PageSection[], b: PageSection[]) {
  return (
    a.length === b.length &&
    a.every((section, i) => section.id === b[i].id && section.title === b[i].title)
  )
}

/** The current page's sections, and the id of the one being read. */
function usePageSections(pathname: string | null) {
  const [sections, setSections] = React.useState<PageSection[]>([])
  const [activeId, setActiveId] = React.useState<string | null>(null)

  // Read them after each navigation, and again as the page streams in or a
  // hidden page shows again (React toggles its style).
  React.useEffect(() => {
    const content = document.querySelector("[data-docs-content]")
    if (!content) {
      return
    }
    const update = () => {
      const next = readSections()
      setSections((current) => (sameSections(current, next) ? current : next))
    }
    const timer = setTimeout(update)
    const observer = new MutationObserver(update)
    observer.observe(content, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style"],
    })
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [pathname])

  // Follow the section in view as the page scrolls.
  React.useEffect(() => {
    const update = () => {
      const tops = sections.map(
        (section) =>
          document.getElementById(section.id)?.getBoundingClientRect().top ??
          Infinity
      )
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      const index = activeSection(tops, ACTIVE_LINE, atBottom)
      setActiveId(index === -1 ? null : sections[index].id)
    }
    const timer = setTimeout(update)
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [sections])

  return { sections, activeId }
}

export { ACTIVE_LINE, sectionElements, usePageSections }
