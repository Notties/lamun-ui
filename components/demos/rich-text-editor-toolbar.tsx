"use client"

import * as React from "react"
import { UndoLeftRoundIcon, UndoRightRoundIcon } from "@solar-icons/react/linear"

import {
  RichTextEditor,
  type RichTextEditorHandle,
} from "@/components/arc/rich-text-editor/rich-text-editor"
import { Button } from "@/components/ui/button"

const templates = [
  {
    label: "Late delivery",
    text: "Hi,\n\nYour order is running **one day late**. Sorry about that.\n\n- We'll send the new time by 18:00\n- Delivery is free",
  },
  {
    label: "Refund",
    text: "Hi,\n\nYour refund is on its way. It takes **3 to 5 days** to reach your account.",
  },
]

export default function RichTextEditorToolbarDemo() {
  const editor = React.useRef<RichTextEditorHandle>(null)
  const [history, setHistory] = React.useState({ canUndo: false, canRedo: false })

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {templates.map(({ label, text }) => (
          <Button
            key={label}
            size="sm"
            variant="outline"
            onClick={() => editor.current?.setMarkdown(text)}
          >
            {label}
          </Button>
        ))}
        <span className="ml-auto flex gap-1">
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Undo"
            disabled={!history.canUndo}
            onClick={() => editor.current?.undo()}
          >
            <UndoLeftRoundIcon />
          </Button>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Redo"
            disabled={!history.canRedo}
            onClick={() => editor.current?.redo()}
          >
            <UndoRightRoundIcon />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => editor.current?.clear()}>
            Clear
          </Button>
        </span>
      </div>
      <RichTextEditor
        ref={editor}
        aria-label="Message to the customer"
        placeholder="Pick a template or write your own"
        onHistoryChange={setHistory}
      />
    </div>
  )
}
