"use client"

import * as React from "react"

import { TimePicker } from "@/components/arc/time-picker/time-picker"
import { Button } from "@/components/ui/button"

export default function TimePickerEmptyDemo() {
  const [time, setTime] = React.useState("")

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <TimePicker
        label="Remind me at"
        placeholder="No reminder"
        minuteStep={5}
        value={time}
        onChange={setTime}
      />
      <Button
        size="sm"
        variant="ghost"
        className="self-start"
        disabled={!time}
        onClick={() => setTime("")}
      >
        Clear
      </Button>
    </div>
  )
}
