"use client"

import * as React from "react"

import { Slider } from "@/components/arc/slider/slider"

export default function SliderDemo() {
  const [zoom, setZoom] = React.useState(60)
  const [range, setRange] = React.useState<[number, number]>([20, 80])

  return (
    <div className="flex w-full max-w-xs flex-col gap-8">
      <Slider label="Zoom" value={zoom} onValueChange={setZoom} />
      <Slider
        label="Price"
        value={range}
        onValueChange={setRange}
        step={5}
        format={(value) => `$${value}`}
        thumbLabels={["Minimum price", "Maximum price"]}
      />
    </div>
  )
}
