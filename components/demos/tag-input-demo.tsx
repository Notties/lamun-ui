"use client"

import * as React from "react"

import { TagInput } from "@/components/arc/tag-input/tag-input"

export default function TagInputDemo() {
  const [topics, setTopics] = React.useState(["design", "motion"])

  return (
    <div className="w-full max-w-sm">
      <TagInput
        label="Topics"
        value={topics}
        onValueChange={setTopics}
        description="Press Enter or comma to add."
      />
    </div>
  )
}
