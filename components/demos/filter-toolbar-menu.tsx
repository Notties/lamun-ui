"use client"

import * as React from "react"

import {
  type FilterChip,
  type FilterField,
  FilterMenu,
} from "@/components/arc/filter-toolbar/filter-toolbar"

const fields: FilterField[] = [
  { id: "size", label: "ขนาด", options: ["S", "M", "L"] },
  { id: "color", label: "สี", options: ["ขาว", "ดำ", "น้ำเงิน"] },
]

export default function FilterToolbarMenuDemo() {
  const [active, setActive] = React.useState<FilterChip[]>([
    { id: "size", label: "ขนาด", value: "M" },
  ])

  return (
    <div className="flex flex-col items-start gap-3">
      <FilterMenu
        label="กรองสินค้า"
        align="start"
        fields={fields}
        active={active}
        onSelect={(filter) =>
          setActive((all) => [...all.filter((chip) => chip.id !== filter.id), filter])
        }
      />
      <p className="text-sm text-muted-foreground" role="status">
        {active.map((chip) => `${chip.label} ${chip.value}`).join(", ")}
      </p>
    </div>
  )
}
