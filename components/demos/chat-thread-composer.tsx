"use client"

import * as React from "react"

import { ChatComposer } from "@/components/arc/chat-thread/chat-thread"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function ChatThreadComposerDemo() {
  const [notes, setNotes] = React.useState(["Called the customer, no answer."])
  const [locked, setLocked] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ul className="space-y-2 text-sm">
        {notes.map((note, index) => (
          <li key={index} className="rounded-lg bg-muted px-3 py-2">
            {note}
          </li>
        ))}
      </ul>
      <ChatComposer
        placeholder={locked ? "This order is closed" : "Add a note"}
        allowAttachments={false}
        disabled={locked}
        labels={{ send: "Add the note" }}
        onSend={({ text }) => setNotes((all) => [...all, text])}
      />
      <Label className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
        <Switch checked={locked} onCheckedChange={setLocked} />
        Close the order
      </Label>
    </div>
  )
}
