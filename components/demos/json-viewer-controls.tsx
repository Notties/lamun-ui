"use client"

import * as React from "react"

import { JsonViewer } from "@/components/arc/json-viewer/json-viewer"
import { Button } from "@/components/ui/button"

const data = {
  shop: { name: "Rama 9", open: true },
  hours: { from: "10:00", to: "20:00" },
  staff: ["Maya", "Leo", "นก"],
}
const all = ["branch", "branch.shop", "branch.hours", "branch.staff"]

export default function JsonViewerControlsDemo() {
  const [expanded, setExpanded] = React.useState(["branch", "branch.shop"])

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setExpanded(all)}>
          Open all
        </Button>
        <Button size="sm" variant="outline" onClick={() => setExpanded(["branch"])}>
          Close all
        </Button>
      </div>
      <JsonViewer
        label="Branch"
        rootName="branch"
        data={data}
        expanded={expanded}
        onExpandedChange={setExpanded}
        searchable={false}
      />
    </div>
  )
}
