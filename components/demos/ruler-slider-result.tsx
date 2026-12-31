"use client"

import * as React from "react"

import { RulerSlider } from "@/components/arc/ruler-slider/ruler-slider"

export default function RulerSliderResultDemo() {
  const [height, setHeight] = React.useState(168)
  const [weight, setWeight] = React.useState(62)
  const index = weight / (height / 100) ** 2

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <p className="text-center text-sm text-muted-foreground">
        Body mass index{" "}
        <span
          className="ml-1 text-lg font-semibold text-foreground tabular-nums"
          aria-live="polite"
        >
          {index.toFixed(1)}
        </span>
      </p>
      <RulerSlider
        label="Height"
        unit="cm"
        min={130}
        max={210}
        value={height}
        onValueChange={setHeight}
      />
      <RulerSlider
        label="Weight"
        unit="kg"
        min={35}
        max={140}
        value={weight}
        onValueChange={setWeight}
      />
    </div>
  )
}
