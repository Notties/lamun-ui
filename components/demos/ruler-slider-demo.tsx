"use client"

import * as React from "react"

import { RulerSlider } from "@/components/arc/ruler-slider/ruler-slider"

export default function RulerSliderDemo() {
  const [height, setHeight] = React.useState(172)

  return (
    <div className="w-full max-w-sm">
      <RulerSlider
        label="Height"
        unit="cm"
        min={120}
        max={220}
        value={height}
        onValueChange={setHeight}
      />
    </div>
  )
}
