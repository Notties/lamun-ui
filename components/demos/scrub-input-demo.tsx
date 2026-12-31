"use client"

import * as React from "react"

import { ScrubInput } from "@/components/arc/scrub-input/scrub-input"

export default function ScrubInputDemo() {
  const [width, setWidth] = React.useState(240)
  const [opacity, setOpacity] = React.useState(100)

  return (
    <div className="grid w-full max-w-xs grid-cols-2 gap-2">
      <ScrubInput
        label="W"
        value={width}
        onValueChange={setWidth}
        min={0}
        units={["px", "%"]}
        resetValue={240}
      />
      <ScrubInput
        label="Opacity"
        value={opacity}
        onValueChange={setOpacity}
        min={0}
        max={100}
        unit="%"
      />
    </div>
  )
}
