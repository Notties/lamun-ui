"use client"

import * as React from "react"

import { RulerSlider } from "@/components/arc/ruler-slider/ruler-slider"

export default function RulerSliderCommitDemo() {
  const [saved, setSaved] = React.useState(26)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <RulerSlider
        label="Room"
        unit="°C"
        min={18}
        max={30}
        step={0.5}
        majorEvery={4}
        spacing={14}
        defaultValue={26}
        largeStep={2}
        format={(value) => value.toFixed(1)}
        onValueCommit={setSaved}
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        Set to {saved.toFixed(1)} °C
      </p>
    </div>
  )
}
