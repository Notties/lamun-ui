"use client"

import * as React from "react"

import { ACTIVE_LINE, sectionElements } from "@/components/docs/page-sections"

// In another language a page is a new one, to Next and to the browser: it would
// open at its top, or at its end, where the browser's scroll anchoring puts it.
// To the person it's the page they were reading, so it opens at the same place.

type Place = {
  scrollY: number
  /** The section being read, and how far its top is from the window's. */
  section?: { id: string; top: number }
}

let place: Place | null = null

const topOf = (element: HTMLElement) => element.getBoundingClientRect().top

/** Remembers the place in this page, for the next language's page to open at. */
export function rememberPlace() {
  const section = sectionElements().findLast((element) => topOf(element) <= ACTIVE_LINE)
  place = {
    scrollY: window.scrollY,
    section: section && { id: section.id, top: topOf(section) },
  }
}

/** Whether the page now opening is the last one in another language. */
export const isKeepingPlace = () => place !== null

/** Last in the layout, so the place is set after Next scrolls the new page. */
export function KeepPlace() {
  React.useLayoutEffect(() => {
    if (!place) {
      return
    }
    const { scrollY, section } = place
    place = null
    // A text is longer in one language than in the other, so the section counts
    // for more than how far the page has scrolled.
    const same = section && sectionElements().find((element) => element.id === section.id)
    window.scrollTo(0, same ? window.scrollY + topOf(same) - section.top : scrollY)
  }, [])

  return null
}
