"use client"

import * as React from "react"

import SegmentedControl from "@/components/arc/segmented-control/segmented-control"
import { Badge } from "@/components/ui/badge"

export default function SegmentedControlFullDemo() {
  const [tab, setTab] = React.useState("open")

  return (
    <div className="w-full max-w-sm">
      <SegmentedControl
        label="Requests"
        fullWidth
        value={tab}
        onValueChange={setTab}
        options={[
          { value: "open", label: "Open", accessory: <Badge>4</Badge> },
          { value: "done", label: "Done", accessory: <Badge>28</Badge> },
        ]}
      />
    </div>
  )
}
