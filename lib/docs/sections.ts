// A page's sections, for "On this page" beside it. Pages mark each
// section with an id and data-section (see DocSection and ComponentPreview).

/** A section's id from its title: "API reference" → "api-reference". */
export function sectionId(title: string) {
  const id = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
  return id || "section"
}

/**
 * The index of the section being read, from the sections' tops relative to
 * the window: the last one at or above `line`, the first when none is, and
 * the last at the bottom of the page (a short last section may never reach
 * the line). -1 without sections.
 */
export function activeSection(tops: number[], line: number, atBottom: boolean) {
  if (tops.length === 0) {
    return -1
  }
  if (atBottom) {
    return tops.length - 1
  }
  let index = 0
  tops.forEach((top, i) => {
    if (top <= line) {
      index = i
    }
  })
  return index
}
