"use client"

import * as React from "react"
import { AddIcon, TagIcon } from "@solar-icons/react/linear"

import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

export default function CommandCreateDemo() {
  const [tags, setTags] = React.useState(["Hardware", "Payments", "Training"])
  const [search, setSearch] = React.useState("Retail")
  const isNew =
    search.trim() &&
    !tags.some((tag) => tag.toLowerCase() === search.trim().toLowerCase())

  return (
    <Command className="h-auto w-full max-w-xs shadow-popover">
      <CommandInput
        value={search}
        onValueChange={setSearch}
        placeholder="Find or add a tag"
      />
      <CommandList>
        <CommandGroup>
          {tags.map((tag) => (
            <CommandItem key={tag} value={tag}>
              <TagIcon />
              {tag}
            </CommandItem>
          ))}
          {isNew && (
            <CommandItem
              value={search}
              onSelect={() => {
                setTags([...tags, search.trim()])
                setSearch("")
              }}
            >
              <AddIcon />
              Add “{search.trim()}”
            </CommandItem>
          )}
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
