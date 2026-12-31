import { Slider } from "@/components/arc/slider/slider"

export default function SliderMarksDemo() {
  return (
    <div className="w-full max-w-xs">
      <Slider
        label="Quality"
        defaultValue={50}
        step={25}
        marks={[
          { value: 0, label: "Low" },
          { value: 50, label: "Medium" },
          { value: 100, label: "High" },
        ]}
      />
    </div>
  )
}
