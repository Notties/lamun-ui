"use client"

import { cn } from "cn"
import * as React from "react"

import { masonryLayout } from "@/lib/masonry"

// Masonry on the grid's columns (the className's grid-cols-*, container
// queries included): each item takes the shortest column, in reading order,
// and sits under the items before it there. Items are absolutely positioned
// in their column and moved with transforms, so when one changes height, like
// a collapsible closing, the items below follow every frame without the grid
// laying out again, and none jumps to another column halfway. Items keep
// their parent, so their state survives a change in the number of columns.
// Until it has measured, the grid shows the items in plain rows.
function Masonry({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    const grid = ref.current
    if (!grid) {
      return
    }

    let count = 0
    let columns: number[] = []

    const place = () => {
      const style = getComputedStyle(grid)
      const items = Array.from(grid.children) as HTMLElement[]
      const nextCount = style.gridTemplateColumns.split(" ").length
      if (nextCount !== count) {
        count = nextCount
        columns = []
      }
      const gap = Number.parseFloat(style.columnGap) || 0
      const layout = masonryLayout({
        heights: items.map((item) => item.getBoundingClientRect().height),
        count,
        gap,
        columns,
      })
      columns = layout.columns
      items.forEach((item, index) => {
        // An absolutely positioned item's auto end line is the grid's edge,
        // so the span is spelled out.
        item.style.gridColumn = `${layout.columns[index] + 1} / span 1`
        item.style.transform = `translateY(${layout.tops[index]}px)`
      })
      grid.style.height = `${layout.height}px`
      grid.dataset.masonry = "ready"
    }

    const resize = new ResizeObserver(place)
    const observe = () => {
      resize.disconnect()
      resize.observe(grid)
      for (const item of grid.children) {
        resize.observe(item)
      }
    }
    // Items added or removed (a filter) start the columns over.
    const mutation = new MutationObserver(() => {
      columns = []
      observe()
      place()
    })

    place()
    observe()
    mutation.observe(grid, { childList: true })
    return () => {
      resize.disconnect()
      mutation.disconnect()
    }
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        "relative grid items-start gap-3 data-[masonry=ready]:*:absolute data-[masonry=ready]:*:inset-x-0 data-[masonry=ready]:*:top-0",
        className
      )}
    >
      {children}
    </div>
  )
}

function MasonryItem({ children }: { children: React.ReactNode }) {
  return <div className="min-w-0">{children}</div>
}

export { Masonry, MasonryItem }
