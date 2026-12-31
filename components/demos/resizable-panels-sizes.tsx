"use client"

import * as React from "react"

import {
  ResizablePanel,
  ResizablePanels,
} from "@/components/arc/resizable-panels/resizable-panels"

export default function ResizablePanelsSizesDemo() {
  const [sizes, setSizes] = React.useState<number[]>([])

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="h-56 w-full">
        <ResizablePanels label="Report" onLayoutChange={setSizes}>
          <ResizablePanel
            id="report-list"
            label="Reports"
            defaultSize={40}
            minSize={140}
            maxSize={320}
          >
            <div className="p-4 text-sm">Reports, 320 px at most</div>
          </ResizablePanel>
          <ResizablePanel id="report-page" label="Page" defaultSize={40} minSize={140}>
            <div className="p-4 text-sm">The report</div>
          </ResizablePanel>
          <ResizablePanel
            id="report-notes"
            label="Notes"
            defaultSize={20}
            minSize={120}
            collapsible
            defaultCollapsed
          >
            <div className="p-4 text-sm">Notes</div>
          </ResizablePanel>
        </ResizablePanels>
      </div>
      <p className="text-sm text-muted-foreground tabular-nums" role="status">
        {sizes.length
          ? sizes.map((size) => `${Math.round(size)}%`).join(" / ")
          : "Drag a divider"}
      </p>
    </div>
  )
}
