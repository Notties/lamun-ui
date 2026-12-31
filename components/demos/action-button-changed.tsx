"use client"

import * as React from "react"

import { ActionButton } from "@/components/arc/action-button/action-button"
import { Input } from "@/components/ui/input"

export default function ActionButtonChangedDemo() {
  const [saved, setSaved] = React.useState("Rama 9 branch")
  const [name, setName] = React.useState(saved)

  async function save() {
    // Your request goes here.
    await new Promise((resolve) => setTimeout(resolve, 900))
    setSaved(name)
  }

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-3">
      <Input
        aria-label="Shop name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <ActionButton
        label="Save name"
        disabled={!name.trim() || name === saved}
        onAction={save}
      />
    </div>
  )
}
