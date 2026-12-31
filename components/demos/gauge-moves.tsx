"use client"

import * as React from "react"

import { Gauge } from "@/components/arc/gauge/gauge"
import { Slider } from "@/components/arc/slider/slider"

export default function GaugeMovesDemo() {
  const [litres, setLitres] = React.useState(640)

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <Gauge
        label="น้ำในถัง"
        min={100}
        max={1000}
        value={litres}
        detail={`เหลือ ${litres} ลิตร`}
        thresholds={[
          { from: 100, tone: "danger", label: "ใกล้หมด" },
          { from: 300, tone: "warning", label: "ควรเติม" },
          { from: 500, tone: "success", label: "พอใช้" },
        ]}
      />
      <Slider
        label="ระดับน้ำ"
        min={100}
        max={1000}
        step={20}
        value={litres}
        onValueChange={setLitres}
        format={(value) => `${value} ลิตร`}
      />
    </div>
  )
}
