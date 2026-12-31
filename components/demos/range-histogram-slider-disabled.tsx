import { RangeHistogramSlider } from "@/components/arc/range-histogram-slider/range-histogram-slider"

const ages = Array.from(
  { length: 160 },
  (_, index) => 18 + ((index * 13) % 30) + ((index * 7) % 18)
)

export default function RangeHistogramSliderDisabledDemo() {
  return (
    <div className="w-full max-w-sm">
      <RangeHistogramSlider
        label="Age"
        data={ages}
        bins={16}
        defaultValue={[25, 45]}
        disabled
      />
    </div>
  )
}
