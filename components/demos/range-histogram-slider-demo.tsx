"use client"

import * as React from "react"

import { RangeHistogramSlider } from "@/components/arc/range-histogram-slider/range-histogram-slider"

// Two clusters of nightly prices, budget rooms and suites.
const prices = Array.from({ length: 220 }, (_, index) =>
  Math.round(
    index % 4 === 0
      ? 320 + ((index * 29) % 110)
      : 60 + ((index * 17) % 90) + ((index * 31) % 95)
  )
)

export default function RangeHistogramSliderDemo() {
  const [range, setRange] = React.useState<[number, number]>([80, 320])

  return (
    <div className="w-full max-w-sm">
      <RangeHistogramSlider
        label="Price per night"
        data={prices}
        min={0}
        max={500}
        step={5}
        bins={25}
        value={range}
        onValueChange={setRange}
        format={(value) => `$${value}`}
      />
    </div>
  )
}
