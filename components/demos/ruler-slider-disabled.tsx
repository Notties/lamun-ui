import { RulerSlider } from "@/components/arc/ruler-slider/ruler-slider"

export default function RulerSliderDisabledDemo() {
  return (
    <div className="w-full max-w-sm">
      <RulerSlider label="Angle" unit="°" min={0} max={90} defaultValue={45} disabled />
    </div>
  )
}
