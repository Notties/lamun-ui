import { RulerSlider } from "@/components/arc/ruler-slider/ruler-slider"

export default function RulerSliderSpacingDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <RulerSlider
        label="ระยะส่ง"
        unit="กม."
        min={0}
        max={300}
        spacing={5}
        majorEvery={10}
        defaultValue={120}
      />
      <RulerSlider
        label="จำนวนกล่อง"
        unit="กล่อง"
        min={0}
        max={40}
        spacing={20}
        majorEvery={5}
        defaultValue={12}
      />
    </div>
  )
}
