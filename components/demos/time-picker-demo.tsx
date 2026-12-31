"use client"

import * as React from "react"

import { TimePicker } from "@/components/arc/time-picker/time-picker"

export default function TimePickerDemo() {
  const [time, setTime] = React.useState("14:30")

  return (
    <div className="w-full max-w-xs">
      <TimePicker label="Start time" value={time} onChange={setTime} minuteStep={30} />
    </div>
  )
}
