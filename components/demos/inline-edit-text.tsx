"use client"

import * as React from "react"

import { InlineEdit } from "@/components/arc/inline-edit/inline-edit"

export default function InlineEditTextDemo() {
  const [note, setNote] = React.useState("")

  return (
    <div className="w-full max-w-sm">
      <InlineEdit
        label="Description"
        variant="body"
        multiline
        placeholder="Add a description"
        value={note}
        onSave={setNote}
      />
    </div>
  )
}
