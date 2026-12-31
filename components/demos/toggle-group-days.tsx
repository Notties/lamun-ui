"use client"

import * as React from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/arc/toggle-group/toggle-group"

const days = [
  ["mon", "จ"],
  ["tue", "อ"],
  ["wed", "พ"],
  ["thu", "พฤ"],
  ["fri", "ศ"],
  ["sat", "ส"],
  ["sun", "อา"],
]
const names: Record<string, string> = {
  mon: "วันจันทร์",
  tue: "วันอังคาร",
  wed: "วันพุธ",
  thu: "วันพฤหัสบดี",
  fri: "วันศุกร์",
  sat: "วันเสาร์",
  sun: "วันอาทิตย์",
}

export default function ToggleGroupDaysDemo() {
  const [on, setOn] = React.useState(["mon", "wed", "fri"])

  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup type="multiple" label="วันส่งของ" value={on} onValueChange={setOn}>
        {days.map(([value, short]) => (
          <ToggleGroupItem key={value} value={value} label={names[value]}>
            {short}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {on.length === 0 ? "ยังไม่มีวันส่งของ" : `ส่งสัปดาห์ละ ${on.length} วัน`}
      </p>
    </div>
  )
}
