"use client"

import * as React from "react"
import { MapPointIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import { FilterMenu } from "@/components/ui/filter-menu"

const branches = [
  { name: "Rama 9", city: "Bangkok" },
  { name: "Ari", city: "Bangkok" },
  { name: "Nimman", city: "Chiang Mai" },
  { name: "Old Town", city: "Phuket" },
]
const cities = [...new Set(branches.map(({ city }) => city))].map((city) => ({ value: city, label: city }))

export default function FilterMenuListDemo() {
  const [city, setCity] = React.useState(["Bangkok"])
  const shown = branches.filter((branch) => city.length === 0 || city.includes(branch.city))

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <FilterMenu label="City" icon={<MapPointIcon />} options={cities} value={city} onValueChange={setCity} />
        <span className="text-xs text-muted-foreground tabular-nums" aria-live="polite">
          {shown.length} of {branches.length}
        </span>
      </div>
      <ul className="divide-y rounded-lg bg-card text-sm ring-1 ring-border">
        {shown.map((branch) => (
          <li key={branch.name} className="flex items-center justify-between gap-3 px-4 py-2.5">
            {branch.name}
            <Badge>{branch.city}</Badge>
          </li>
        ))}
      </ul>
    </div>
  )
}
