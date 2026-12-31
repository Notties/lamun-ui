"use client"

import * as React from "react"

import { SlotText } from "@/components/arc/slot-text/slot-text"
import { Button } from "@/components/ui/button"

export default function SlotTextQueueDemo() {
  const [number, setNumber] = React.useState(41)

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-4 rounded-lg bg-card p-6 text-center ring-1 ring-border">
      <p className="text-sm text-muted-foreground">เชิญหมายเลข</p>
      <p className="text-5xl font-semibold tabular-nums">
        <SlotText value={`A${number}`} duration={1.4} stagger={0.14} spins={2} announce />
      </p>
      <p className="text-sm">ที่ช่อง {(number % 4) + 1}</p>
      <Button
        className="w-full"
        onClick={() => setNumber((value) => (value === 99 ? 1 : value + 1))}
      >
        คิวถัดไป
      </Button>
    </div>
  )
}
