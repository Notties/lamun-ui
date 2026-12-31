"use client"

import * as React from "react"

import { InlineEdit } from "@/components/arc/inline-edit/inline-edit"

export default function InlineEditHeadingDemo() {
  const [title, setTitle] = React.useState("October stock count")
  const [text, setText] = React.useState(
    "Everything on the shop floor, then the back room."
  )

  return (
    <div className="flex w-full max-w-sm flex-col gap-1">
      <InlineEdit
        as="h1"
        label="Title"
        value={title}
        onSave={setTitle}
        validate={(next) => (next.trim() ? null : "Give it a name")}
      />
      <InlineEdit
        as="p"
        variant="body"
        multiline
        label="Description"
        value={text}
        onSave={setText}
      />
    </div>
  )
}
