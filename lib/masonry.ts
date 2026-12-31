// Where each masonry item sits: its column and its distance from the top.
// Items go to the shortest column so far, in reading order. Columns given
// from an earlier layout are kept when they still fit, so items don't jump to
// another column while one of them changes height.

export type MasonryLayout = {
  columns: number[]
  tops: number[]
  /** The height of the tallest column. */
  height: number
}

export function masonryLayout({
  heights,
  count,
  gap,
  columns,
}: {
  heights: number[]
  count: number
  gap: number
  columns?: number[]
}): MasonryLayout {
  const keep =
    columns?.length === heights.length &&
    columns.every((column) => column >= 0 && column < count)
  const fill = new Array<number>(count).fill(0)
  const placed = heights.map((height, index) => {
    const column = keep && columns ? columns[index] : fill.indexOf(Math.min(...fill))
    const top = fill[column]
    fill[column] = top + height + gap
    return { column, top }
  })

  return {
    columns: placed.map((item) => item.column),
    tops: placed.map((item) => item.top),
    height: heights.length ? Math.max(...fill) - gap : 0,
  }
}
