"use client"

import * as React from "react"

import { SearchField } from "@/components/arc/search-field/search-field"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"

export default function SearchFieldKeyDemo() {
  const [query, setQuery] = React.useState("")
  const box = React.useRef<HTMLDivElement>(null)
  const focus = () => box.current?.querySelector("input")?.focus()

  return (
    <div
      ref={box}
      className="flex w-full max-w-sm items-end gap-2"
      onKeyDown={(event) => {
        if (event.key === "/" && !(event.target instanceof HTMLInputElement)) {
          event.preventDefault()
          focus()
        }
      }}
    >
      <div className="min-w-0 flex-1">
        <SearchField
          label="Search orders"
          placeholder="Number"
          value={query}
          onValueChange={setQuery}
        />
      </div>
      <Button variant="outline" onClick={focus}>
        Search <Kbd>/</Kbd>
      </Button>
    </div>
  )
}
