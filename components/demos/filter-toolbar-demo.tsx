"use client"

import * as React from "react"

import {
  FilterToolbar,
  type FilterChip,
} from "@/components/arc/filter-toolbar/filter-toolbar"

const fields = [
  { id: "status", label: "Status", options: ["Open", "In progress", "Closed"] },
  { id: "owner", label: "Owner", options: ["Maya", "Leo", "Sara"] },
]

export default function FilterToolbarDemo() {
  const [filters, setFilters] = React.useState<FilterChip[]>([
    { id: "status", label: "Status", value: "Open" },
  ])

  return (
    <div className="w-full max-w-lg">
      <FilterToolbar
        filters={filters}
        onRemove={(id) => setFilters((all) => all.filter((chip) => chip.id !== id))}
        onClearAll={() => setFilters([])}
        addFilter={{
          fields,
          onAdd: (added) =>
            setFilters((all) => [...all.filter((chip) => chip.id !== added.id), added]),
        }}
      />
    </div>
  )
}
