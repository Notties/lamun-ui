"use client"

import * as React from "react"

import {
  MentionInput,
  type MentionValue,
} from "@/components/arc/mention-input/mention-input"

const people = [
  { id: "u1", name: "Maya Chen", role: "Design lead" },
  { id: "u2", name: "Theo Park", role: "Engineer" },
  { id: "u3", name: "สมชาย ใจดี", role: "คลังสินค้า" },
]
const channels = [
  { id: "c1", name: "launch", description: "Release planning", members: 14 },
]

export default function MentionInputDemo() {
  const [value, setValue] = React.useState<MentionValue>({ text: "", mentions: [] })

  return (
    <div className="w-full max-w-md">
      <MentionInput
        aria-label="Comment"
        placeholder="Write a comment, @ to mention"
        people={people}
        channels={channels}
        value={value}
        onChange={setValue}
      />
    </div>
  )
}
