"use client"

import * as React from "react"

import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

export default function SegmentedControlAheadDemo() {
  const [range, setRange] = React.useState("7")
  const [ready, setReady] = React.useState(["7"])

  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl
        label="Days"
        value={range}
        onValueChange={setRange}
        onOptionIntent={(value) =>
          setReady((all) => (all.includes(value) ? all : [...all, value]))
        }
        options={[
          { value: "7", label: "7 days" },
          { value: "30", label: "30 days" },
          { value: "90", label: "90 days" },
        ]}
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        Loaded: {ready.map((days) => `${days} days`).join(", ")}
      </p>
    </div>
  )
}
