"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

const replies = {
  Thanks: "Thank you for your order. We'll write again once it's on its way.",
  "Need more": "Could you send us a photo of the label on the back?",
  Refund: "Your refund is on its way and arrives within 5 working days.",
}

export default function TextareaRepliesDemo() {
  const [text, setText] = React.useState(replies.Thanks)

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex flex-wrap gap-1.5">
        {Object.entries(replies).map(([name, reply]) => (
          <Button key={name} size="xs" variant="outline" onClick={() => setText(reply)}>
            {name}
          </Button>
        ))}
      </div>
      <Textarea
        aria-label="Reply"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
    </div>
  )
}
