"use client"

import { ElasticSlider } from "@/components/arc/elastic-slider/elastic-slider"

export default function ElasticSliderMarksDemo() {
  return (
    <div className="w-full max-w-xs">
      <ElasticSlider
        label="Speed"
        defaultValue={1}
        min={0.5}
        max={2}
        step={0.25}
        marks={[
          { value: 0.5, label: "0.5×" },
          { value: 1, label: "1×" },
          { value: 1.5, label: "1.5×" },
          { value: 2, label: "2×" },
        ]}
        format={(value) => `${value}×`}
      />
    </div>
  )
}
