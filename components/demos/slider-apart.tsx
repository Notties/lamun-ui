"use client"

import { Slider } from "@/components/arc/slider/slider"

const clock = (hour: number) => `${String(hour).padStart(2, "0")}:00`

export default function SliderApartDemo() {
  return (
    <div className="w-full max-w-xs">
      <Slider
        label="เวลาเปิดร้าน"
        min={6}
        max={24}
        defaultValue={[9, 18]}
        minStepsBetweenThumbs={2}
        largeStep={3}
        format={clock}
        thumbLabels={["เปิด", "ปิด"]}
        marks={[
          { value: 6, label: "06:00" },
          { value: 12, label: "12:00" },
          { value: 18, label: "18:00" },
          { value: 24, label: "24:00" },
        ]}
      />
    </div>
  )
}
