"use client"

import { RulerSlider } from "@/components/arc/ruler-slider/ruler-slider"

export default function RulerSliderDecimalsDemo() {
  return (
    <div className="w-full max-w-sm">
      <RulerSlider
        label="Weight"
        unit="kg"
        min={40}
        max={120}
        step={0.5}
        majorEvery={10}
        defaultValue={64.5}
        format={(value) => value.toFixed(1)}
      />
    </div>
  )
}
