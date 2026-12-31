"use client"

import * as React from "react"

import { Slider } from "@/components/arc/slider/slider"

export default function SliderCommitDemo() {
  const [saved, setSaved] = React.useState(60)

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Slider
        label="Screen brightness"
        defaultValue={60}
        onValueCommit={setSaved}
        format={(value) => `${value}%`}
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        Saved at {saved}%
      </p>
    </div>
  )
}
