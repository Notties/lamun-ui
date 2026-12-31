"use client"

import * as React from "react"

import { MultiSelect } from "@/components/arc/multi-select/multi-select"

export default function MultiSelectDemo() {
  const [labels, setLabels] = React.useState(["bug", "docs"])

  return (
    <div className="w-full max-w-xs">
      <MultiSelect
        label="Labels"
        value={labels}
        onValueChange={setLabels}
        options={[
          { value: "bug", label: "Bug" },
          { value: "feature", label: "Feature" },
          { value: "docs", label: "Docs" },
          { value: "design", label: "Design" },
        ]}
      />
    </div>
  )
}
