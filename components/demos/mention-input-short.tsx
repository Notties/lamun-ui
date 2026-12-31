"use client"

import * as React from "react"

import { MentionInput } from "@/components/arc/mention-input/mention-input"

export default function MentionInputShortDemo() {
  const [added, setAdded] = React.useState("")

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <MentionInput
        aria-label="Reply"
        placeholder="Reply, @ for a person"
        maxRows={3}
        maxSuggestions={2}
        placement="top"
        people={[
          { id: "u1", name: "Maya Chen", role: "Manager" },
          { id: "u2", name: "Leo Park", role: "Counter" },
          { id: "u3", name: "Anong Suk", role: "Counter" },
        ]}
        onMentionAdd={(mention) => setAdded(mention.label)}
      />
      <p className="min-h-4 text-xs text-muted-foreground" aria-live="polite">
        {added && `${added} will get a message`}
      </p>
    </div>
  )
}
