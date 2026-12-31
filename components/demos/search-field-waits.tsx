"use client"

import * as React from "react"

import { SearchField } from "@/components/arc/search-field/search-field"
import { Spinner } from "@/components/ui/spinner"

const cities = [
  "Bangkok",
  "Buriram",
  "Chiang Mai",
  "Chiang Rai",
  "Chon Buri",
  "Khon Kaen",
  "Krabi",
  "Phuket",
  "Rayong",
  "Trat",
]

export default function SearchFieldWaitsDemo() {
  const [query, setQuery] = React.useState("chi")
  const [asked, setAsked] = React.useState("chi")
  React.useEffect(() => {
    const timer = setTimeout(() => setAsked(query), 500)
    return () => clearTimeout(timer)
  }, [query])
  const found = cities
    .filter((city) => city.toLowerCase().includes(asked.toLowerCase()))
    .slice(0, 4)

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <SearchField label="City" value={query} onValueChange={setQuery} />
      <div className="min-h-32 text-sm" aria-live="polite">
        {query !== asked ? (
          <p className="flex items-center gap-2 py-1.5 text-muted-foreground">
            <Spinner /> Looking
          </p>
        ) : (
          <ul>
            {found.map((city) => (
              <li key={city} className="py-1.5">
                {city}
              </li>
            ))}
            {found.length === 0 && (
              <li className="py-1.5 text-muted-foreground">No city by that name</li>
            )}
          </ul>
        )}
      </div>
    </div>
  )
}
