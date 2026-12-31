"use client"

import * as React from "react"

import { FilterToolbar } from "@/components/arc/filter-toolbar/filter-toolbar"
import { Button } from "@/components/ui/button"

const all = [
  { id: "status", label: "Status", value: "Open" },
  { id: "owner", label: "Owner", value: "Maya" },
  { id: "branch", label: "สาขา", value: "กรุงเทพ" },
  { id: "due", label: "Due", value: "This week" },
]

export default function FilterToolbarSeveralDemo() {
  const [filters, setFilters] = React.useState(all)

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <FilterToolbar
        filters={filters}
        onRemove={(id) => setFilters((list) => list.filter((filter) => filter.id !== id))}
        onClearAll={() => setFilters([])}
      />
      {filters.length === 0 && (
        <Button size="sm" variant="outline" onClick={() => setFilters(all)}>
          Bring them back
        </Button>
      )}
    </div>
  )
}
