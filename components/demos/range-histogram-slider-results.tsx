"use client"

import * as React from "react"

import { RangeHistogramSlider } from "@/components/arc/range-histogram-slider/range-histogram-slider"
import { Button } from "@/components/ui/button"

const prices = Array.from(
  { length: 180 },
  (_, index) => 400 + ((index * 137) % 900) + ((index * 53) % 1200)
)
const between = ([low, high]: [number, number]) =>
  prices.filter((price) => price >= low && price <= high).length

export default function RangeHistogramSliderResultsDemo() {
  const [found, setFound] = React.useState(() => between([800, 1800]))

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <RangeHistogramSlider
        label="ราคาต่อคืน"
        data={prices}
        min={400}
        max={2500}
        step={100}
        bins={21}
        defaultValue={[800, 1800]}
        thumbLabels={["ราคาต่ำสุด", "ราคาสูงสุด"]}
        format={(value) => `฿${value.toLocaleString("en-US")}`}
        onValueCommit={(range) => setFound(between(range))}
      />
      <Button disabled={found === 0}>
        {found === 0 ? "ไม่มีห้องในช่วงนี้" : `ดู ${found} ห้อง`}
      </Button>
    </div>
  )
}
