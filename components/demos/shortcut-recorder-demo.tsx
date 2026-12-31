"use client"

import * as React from "react"

import { ShortcutRecorder } from "@/components/arc/shortcut-recorder/shortcut-recorder"

export default function ShortcutRecorderDemo() {
  const [shortcut, setShortcut] = React.useState<string | null>("mod+j")

  return (
    <div className="w-full max-w-sm">
      <ShortcutRecorder
        label="Quick note"
        value={shortcut}
        onValueChange={setShortcut}
        resetValue="mod+j"
        bindings={[{ shortcut: "mod+p", label: "Print" }]}
      />
    </div>
  )
}
