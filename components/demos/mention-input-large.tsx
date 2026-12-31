"use client"

import * as React from "react"

import {
  MentionInput,
  type MentionValue,
} from "@/components/arc/mention-input/mention-input"

export default function MentionInputLargeDemo() {
  const [value, setValue] = React.useState<MentionValue>({ text: "", mentions: [] })
  const [sent, setSent] = React.useState("")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <MentionInput
        aria-label="Message"
        placeholder="Message the team"
        minRows={3}
        submitOnEnter
        people={[
          { id: "m1", name: "Maya Chen", role: "Design lead" },
          { id: "m2", name: "Leo Park", role: "Engineer" },
        ]}
        value={value}
        onChange={setValue}
        onSubmit={(next) => {
          setSent(next.text)
          setValue({ text: "", mentions: [] })
        }}
      />
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </p>
    </div>
  )
}
