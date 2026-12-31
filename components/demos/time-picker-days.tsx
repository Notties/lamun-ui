"use client"

import * as React from "react"

import { TimePicker } from "@/components/arc/time-picker/time-picker"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

const days = ["Friday", "Saturday", "Sunday"]

export default function TimePickerDaysDemo() {
  const [open, setOpen] = React.useState(["Friday", "Saturday"])

  return (
    <ul className="w-full max-w-sm space-y-3">
      {days.map((day) => {
        const on = open.includes(day)
        return (
          <li key={day} className="grid grid-cols-[1fr_9rem] items-center gap-4">
            <Label className="flex items-center gap-3">
              <Switch
                checked={on}
                onCheckedChange={(next) =>
                  setOpen(next ? [...open, day] : open.filter((other) => other !== day))
                }
              />
              {day}
            </Label>
            <TimePicker
              label={`${day}, from`}
              className="[&>:first-child]:sr-only"
              defaultValue="10:00"
              format="24h"
              disabled={!on}
            />
          </li>
        )
      })}
    </ul>
  )
}
