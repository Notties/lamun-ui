"use client"

import * as React from "react"
import { AddCircleIcon } from "@solar-icons/react/linear"

import { TagInput } from "@/components/arc/tag-input/tag-input"
import { Button } from "@/components/ui/button"

const ideas = ["Vegan", "Spicy", "Contains nuts", "Best seller", "Gluten free"]

export default function TagInputIdeasDemo() {
  const [tags, setTags] = React.useState(["Spicy"])
  const left = ideas.filter((idea) => !tags.includes(idea))

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <TagInput label="Labels on the menu" value={tags} onValueChange={setTags} />
      <div className="flex min-h-8 flex-wrap gap-1.5">
        {left.map((idea) => (
          <Button
            key={idea}
            size="xs"
            variant="outline"
            onClick={() => setTags([...tags, idea])}
          >
            <AddCircleIcon />
            {idea}
          </Button>
        ))}
      </div>
    </div>
  )
}
