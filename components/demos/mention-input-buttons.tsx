"use client"

import * as React from "react"

import {
  MentionInput,
  type MentionInputHandle,
} from "@/components/arc/mention-input/mention-input"
import { Button } from "@/components/ui/button"

const people = [
  { id: "u1", name: "Maya Chen", role: "Manager" },
  { id: "u2", name: "Leo Park", role: "Counter" },
]
const channels = [{ id: "c1", name: "rama-9", description: "The branch", members: 9 }]

export default function MentionInputButtonsDemo() {
  const field = React.useRef<MentionInputHandle>(null)

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <MentionInput
        ref={field}
        aria-label="Note"
        placeholder="Write a note"
        minRows={2}
        people={people}
        channels={channels}
      />
      <div className="flex gap-1">
        <Button
          size="xs"
          variant="outline"
          onClick={() => field.current?.openSuggestions("person")}
        >
          @ Person
        </Button>
        <Button
          size="xs"
          variant="outline"
          onClick={() => field.current?.openSuggestions("channel")}
        >
          # Channel
        </Button>
        <Button
          size="xs"
          variant="ghost"
          className="ml-auto"
          onClick={() => field.current?.clear()}
        >
          Clear
        </Button>
      </div>
    </div>
  )
}
