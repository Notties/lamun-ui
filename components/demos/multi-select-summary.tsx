"use client"

import * as React from "react"

import { MultiSelect } from "@/components/arc/multi-select/multi-select"

export default function MultiSelectSummaryDemo() {
  const [days, setDays] = React.useState(["sat", "sun"])

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <MultiSelect
        label="Closed on"
        maxVisible={3}
        value={days}
        onValueChange={setDays}
        options={[
          { value: "mon", label: "Monday" },
          { value: "wed", label: "Wednesday" },
          { value: "fri", label: "Friday" },
          { value: "sat", label: "Saturday" },
          { value: "sun", label: "Sunday" },
        ]}
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {days.length === 0 ? "Open every day." : `Open ${7 - days.length} days a week.`}
      </p>
    </div>
  )
}
