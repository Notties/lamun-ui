"use client"

import * as React from "react"
import { cn } from "cn"

import { TimePicker } from "@/components/arc/time-picker/time-picker"

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))

export default function TimePickerHoursDemo() {
  const [from, setFrom] = React.useState("08:30")
  const [to, setTo] = React.useState("17:30")
  const length = (minutes(to) - minutes(from)) / 60

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="grid grid-cols-2 gap-3">
        <TimePicker
          label="เข้างาน"
          format="24h"
          minuteStep={30}
          value={from}
          onChange={setFrom}
        />
        <TimePicker
          label="เลิกงาน"
          format="24h"
          minuteStep={30}
          value={to}
          onChange={setTo}
        />
      </div>
      <p
        className={cn(
          "text-sm",
          length > 0 ? "text-muted-foreground" : "text-destructive"
        )}
        aria-live="polite"
      >
        {length > 0 ? `รวม ${length} ชั่วโมง` : "เวลาเลิกงานต้องอยู่หลังเวลาเข้างาน"}
      </p>
    </div>
  )
}
