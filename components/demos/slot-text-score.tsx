"use client"

import * as React from "react"

import { SlotText } from "@/components/arc/slot-text/slot-text"
import { Button } from "@/components/ui/button"

export default function SlotTextScoreDemo() {
  const [home, setHome] = React.useState(2)
  const [away, setAway] = React.useState(1)

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center gap-4 text-4xl font-semibold tabular-nums">
        <SlotText value={home} align="end" />
        <span className="text-xl text-muted-foreground">:</span>
        <SlotText value={away} align="start" />
      </div>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setHome((value) => value + 1)}>
          Home +1
        </Button>
        <Button size="sm" variant="outline" onClick={() => setAway((value) => value + 1)}>
          Away +1
        </Button>
      </div>
    </div>
  )
}
