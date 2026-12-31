"use client"

import * as React from "react"
import { WidgetIcon } from "@solar-icons/react/linear"

import { BadgeDot } from "@/components/ui/badge"
import { FilterMenu, FilterToggle } from "@/components/ui/filter-menu"

const tickets = [
  { kind: "bug", late: true },
  { kind: "bug", late: false },
  { kind: "question", late: true },
  { kind: "idea", late: false },
]
const kinds = [
  { value: "bug", label: "Bug", icon: <BadgeDot className="bg-tag-red-foreground" /> },
  { value: "question", label: "Question", icon: <BadgeDot className="bg-tag-blue-foreground" /> },
  { value: "idea", label: "Idea", icon: <BadgeDot className="bg-tag-yellow-foreground" /> },
]

export default function FilterMenuCountsDemo() {
  const [kind, setKind] = React.useState<string[]>([])
  const [late, setLate] = React.useState(true)
  const inKind = tickets.filter((ticket) => kind.length === 0 || kind.includes(ticket.kind))

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterMenu
        label="Kind"
        icon={<WidgetIcon />}
        value={kind}
        onValueChange={setKind}
        // What each one would leave, with the other filter as it is now.
        options={kinds.map((option) => ({
          ...option,
          count: tickets.filter((ticket) => ticket.kind === option.value && (!late || ticket.late)).length,
        }))}
      />
      <FilterToggle pressed={late} onPressedChange={setLate} count={inKind.filter((ticket) => ticket.late).length}>
        Late
      </FilterToggle>
    </div>
  )
}
