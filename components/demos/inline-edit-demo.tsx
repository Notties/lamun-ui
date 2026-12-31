"use client"

import * as React from "react"

import { InlineEdit } from "@/components/arc/inline-edit/inline-edit"

export default function InlineEditDemo() {
  const [name, setName] = React.useState("Product roadmap")

  return (
    <InlineEdit
      label="Project name"
      value={name}
      validate={(next) => (next.trim() ? null : "Name can’t be empty")}
      onSave={(next) => setName(next)}
    />
  )
}
