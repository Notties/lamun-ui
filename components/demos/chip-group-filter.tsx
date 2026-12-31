"use client"

import * as React from "react"

import { ChipGroup } from "@/components/arc/chip-group/chip-group"

const menu = [
  { name: "Iced latte", tags: ["cold", "milk"] },
  { name: "Black tea", tags: ["hot"] },
  { name: "Lemon soda", tags: ["cold"] },
  { name: "Cocoa", tags: ["hot", "milk"] },
]

export default function ChipGroupFilterDemo() {
  const [tags, setTags] = React.useState(["cold"])
  const found = menu.filter((drink) => tags.every((tag) => drink.tags.includes(tag)))

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <ChipGroup
        label="Drinks"
        value={tags}
        onValueChange={setTags}
        options={[
          { value: "cold", label: "Cold" },
          { value: "hot", label: "Hot" },
          { value: "milk", label: "With milk" },
        ]}
      />
      <ul className="min-h-24 text-sm" aria-live="polite">
        {found.map((drink) => (
          <li key={drink.name} className="py-1">
            {drink.name}
          </li>
        ))}
        {found.length === 0 && (
          <li className="py-1 text-muted-foreground">Nothing is both hot and cold.</li>
        )}
      </ul>
    </div>
  )
}
