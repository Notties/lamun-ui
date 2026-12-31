"use client"

import * as React from "react"

import { MorphSelect } from "@/components/arc/morph-select/morph-select"

export default function MorphSelectDemo() {
  const [zone, setZone] = React.useState<string | null>("asia/bangkok")

  return (
    <div className="w-full max-w-xs">
      <MorphSelect
        label="Time zone"
        value={zone}
        onValueChange={setZone}
        items={[
          {
            label: "Asia",
            options: [
              { value: "asia/bangkok", label: "Bangkok", meta: "UTC+7" },
              { value: "asia/tokyo", label: "Tokyo", meta: "UTC+9" },
            ],
          },
          {
            label: "Europe",
            options: [
              { value: "europe/london", label: "London", meta: "UTC+0" },
              { value: "europe/zurich", label: "Zurich", meta: "UTC+1" },
            ],
          },
        ]}
      />
    </div>
  )
}
