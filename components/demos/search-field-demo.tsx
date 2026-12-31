"use client"

import * as React from "react"

import { SearchField } from "@/components/arc/search-field/search-field"

export default function SearchFieldDemo() {
  const [query, setQuery] = React.useState("")

  return (
    <div className="w-full max-w-xs">
      <SearchField
        label="Search members"
        placeholder="Name or email"
        value={query}
        onValueChange={setQuery}
      />
    </div>
  )
}
