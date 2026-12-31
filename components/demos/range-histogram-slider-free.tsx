"use client"

import { RangeHistogramSlider } from "@/components/arc/range-histogram-slider/range-histogram-slider"

const scores = Array.from({ length: 240 }, (_, index) =>
  Math.min(100, 30 + ((index * 17) % 41) + ((index * 11) % 30))
)

export default function RangeHistogramSliderFreeDemo() {
  return (
    <div className="w-full max-w-sm">
      <RangeHistogramSlider
        label="Test scores"
        data={scores}
        min={0}
        max={100}
        bins={20}
        snapToBins={false}
        minStepsBetweenThumbs={10}
        defaultValue={[47, 83]}
        format={(value) => `${value} pts`}
      />
    </div>
  )
}
