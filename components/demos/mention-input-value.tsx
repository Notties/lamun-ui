"use client"

import * as React from "react"

import {
  MentionInput,
  type MentionValue,
  serializeMentions,
} from "@/components/arc/mention-input/mention-input"

const text = "@Maya Chen can you check order 1042?"

export default function MentionInputValueDemo() {
  const [value, setValue] = React.useState<MentionValue>({
    text,
    mentions: [{ kind: "person", id: "u1", label: "Maya Chen", start: 0, end: 10 }],
  })

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <MentionInput
        aria-label="Message"
        people={[
          { id: "u1", name: "Maya Chen" },
          { id: "u2", name: "Leo Park" },
        ]}
        value={value}
        onChange={setValue}
      />
      <code className="rounded-md bg-card p-3 font-mono text-xs break-words ring-1 ring-border">
        {serializeMentions(value)}
      </code>
    </div>
  )
}
