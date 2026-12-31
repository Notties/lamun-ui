"use client"

import { Ridgeline } from "@/components/arc/ridgeline/ridgeline"

const around = (center: number) =>
  Array.from({ length: 50 }, (_, index) => center + ((index * 19) % 41) - 20)

export default function RidgelineScaleDemo() {
  return (
    <div className="w-full">
      <Ridgeline
        label="ยอดต่อบิลตามช่วงเวลา"
        domain={[0, 1000]}
        bandwidth={60}
        tint={false}
        formatValue={(value) => `฿${Math.round(value)}`}
        series={[
          { id: "am", label: "เช้า", values: around(180).map((value) => value * 1.2) },
          { id: "noon", label: "เที่ยง", values: around(360).map((value) => value * 1.1) },
          { id: "pm", label: "เย็น", values: around(560).map((value) => value * 1.15) },
        ]}
      />
    </div>
  )
}
