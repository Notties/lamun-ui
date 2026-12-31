"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { KbdGroup } from "@/components/ui/kbd"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaSendDemo() {
  const [text, setText] = React.useState("On my way, about ten minutes.")
  const [sent, setSent] = React.useState("")

  function send() {
    if (!text.trim()) return
    setSent(text)
    setText("")
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Textarea
        className="min-h-20"
        value={text}
        placeholder="Write a reply"
        aria-label="Reply"
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault()
            send()
          }
        }}
      />
      <div className="flex items-center justify-between gap-3">
        <p className="truncate text-xs text-muted-foreground" aria-live="polite">
          {sent && `Sent: ${sent}`}
        </p>
        <Button size="sm" disabled={!text.trim()} onClick={send}>
          Send
          <KbdGroup keys={["mod", "↵"]} />
        </Button>
      </div>
    </div>
  )
}
