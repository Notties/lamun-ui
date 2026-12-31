"use client"

import * as React from "react"

import { ElasticSlider } from "@/components/arc/elastic-slider/elastic-slider"

export default function ElasticSliderBareDemo() {
  const [size, setSize] = React.useState(20)

  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <p
        className="flex h-12 items-center justify-center font-medium"
        style={{ fontSize: size }}
      >
        ขนาดตัวอักษร
      </p>
      <ElasticSlider
        label="Text size"
        showValue={false}
        min={14}
        max={32}
        value={size}
        onValueChange={setSize}
        startIcon={<span className="text-xs">A</span>}
        endIcon={<span className="text-lg">A</span>}
      />
    </div>
  )
}
