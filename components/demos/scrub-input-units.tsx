"use client"

import * as React from "react"

import { ScrubInput } from "@/components/arc/scrub-input/scrub-input"

export default function ScrubInputUnitsDemo() {
  const [unit, setUnit] = React.useState("px")

  return (
    <div className="flex w-full max-w-48 flex-col gap-2">
      <ScrubInput
        label="Width"
        defaultValue={320}
        min={0}
        units={["px", "%", "rem"]}
        defaultUnit="px"
        onUnitChange={setUnit}
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        Now in {unit}
      </p>
    </div>
  )
}
