/** Where the docs keep the sidebar's open or closed state. */
export const SIDEBAR_STORAGE_KEY = "ds-sidebar"

/** Whether the panel beside the page ("On this page") is hidden. */
export const ASIDE_STORAGE_KEY = "ds-aside"

/** All components, which uses the panel's room for its cards. */
export const PATH_WITHOUT_ASIDE = "/components"

/** Where the docs keep the ids of the navigation groups left open. */
export const SIDEBAR_GROUPS_KEY = "ds-nav-open"

/** Open on a first visit, as stored: Components, showing its folders. */
export const DEFAULT_OPEN_GROUPS = '["components"]'

/** Group ids are lowercase words; anything else is ignored. */
export const GROUP_ID = /^[a-z-]+$/

/** Whether a stored value means open: anything but "closed" keeps the default. */
export function parseSidebarState(value: string | null) {
  return value !== "closed"
}

/** The group ids in a stored JSON list, keeping only valid ids. */
export function parseGroupIds(value: string | null): string[] {
  try {
    const parsed: unknown = JSON.parse(value ?? "[]")
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string" && GROUP_ID.test(id))
      : []
  } catch {
    return []
  }
}

/**
 * The scrollTop that brings a row into a scrolling view, centred, or null when
 * it is already fully visible. Both rects are in viewport coordinates.
 */
export function scrollTopToReveal(
  view: { top: number; bottom: number; scrollTop: number },
  item: { top: number; bottom: number }
): number | null {
  if (item.top >= view.top && item.bottom <= view.bottom) {
    return null
  }
  const centred =
    view.scrollTop +
    (item.top - view.top) -
    (view.bottom - view.top - (item.bottom - item.top)) / 2
  return Math.max(0, Math.round(centred))
}
