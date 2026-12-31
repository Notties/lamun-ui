"use client"

import * as React from "react"
import { BellOffIcon, PinIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"

export default function ButtonToggleDemo() {
  const [pinned, setPinned] = React.useState(true)
  const [muted, setMuted] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        variant={pinned ? "secondary" : "outline"}
        aria-pressed={pinned}
        onClick={() => setPinned(!pinned)}
      >
        <PinIcon data-icon="inline-start" />
        Pin
      </Button>
      <Button
        variant={muted ? "secondary" : "outline"}
        aria-pressed={muted}
        onClick={() => setMuted(!muted)}
      >
        <BellOffIcon data-icon="inline-start" />
        Mute
      </Button>
    </div>
  )
}
