"use client"

import * as React from "react"
import { cn } from "cn"

import { RichTextEditor } from "@/components/arc/rich-text-editor/rich-text-editor"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const limit = 160

export default function RichTextEditorCountDemo() {
  const [length, setLength] = React.useState(49)
  const [empty, setEmpty] = React.useState(false)

  return (
    <div className="flex w-full flex-col gap-3">
      <RichTextEditor
        aria-label="Reply"
        defaultMarkdown="Thanks for waiting, your order left this morning."
        onChange={({ text, empty }) => {
          setLength(text.trim().length)
          setEmpty(empty)
        }}
      />
      <div className="flex items-center justify-between gap-3">
        <p
          className={cn(
            "text-xs tabular-nums",
            length > limit ? "text-destructive" : "text-muted-foreground"
          )}
          aria-live="polite"
        >
          {length} of {limit}
        </p>
        <Button
          size="sm"
          disabled={empty || length > limit}
          onClick={() => toast.success("Reply sent")}
        >
          Send
        </Button>
      </div>
    </div>
  )
}
