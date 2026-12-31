"use client"

import * as React from "react"
import { cn } from "cn"

import { WaffleChart } from "@/components/arc/waffle-chart/waffle-chart"

const seats = [
  { key: "sold", label: "ขายแล้ว", value: 62 },
  { key: "held", label: "จองไว้", value: 14 },
  { key: "free", label: "ว่าง", value: 24 },
]

export default function WaffleChartOwnDemo() {
  const [active, setActive] = React.useState<string | null>("free")

  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-center gap-8">
      <div className="w-44">
        <WaffleChart
          label="ที่นั่งรอบ 19:00"
          legend={false}
          data={seats}
          activeKey={active}
          onActiveChange={setActive}
          formatValue={(value) => `${value} ที่นั่ง`}
        />
      </div>
      <ul className="w-40 text-sm">
        {seats.map((seat) => (
          <li
            key={seat.key}
            onPointerEnter={() => setActive(seat.key)}
            onPointerLeave={() => setActive(null)}
            className={cn(
              "flex justify-between rounded-md px-3 py-2 transition-colors",
              active === seat.key && "bg-muted font-medium"
            )}
          >
            <span>{seat.label}</span>
            <span className="tabular-nums">{seat.value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
