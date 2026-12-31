"use client"

import * as React from "react"

import { SearchField } from "@/components/arc/search-field/search-field"

const people = ["Maya Chen", "Leo Park", "Sara Ruiz", "สมชาย ใจดี"]

export default function SearchFieldFilterDemo() {
  const [query, setQuery] = React.useState("a")
  const found = people.filter((name) => name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <SearchField label="Find a person" value={query} onValueChange={setQuery} />
      <ul aria-live="polite" className="min-h-28 text-sm">
        {found.map((name) => (
          <li key={name} className="py-1.5">
            {name}
          </li>
        ))}
        {found.length === 0 && (
          <li className="py-1.5 text-muted-foreground">Nobody by that name</li>
        )}
      </ul>
    </div>
  )
}
