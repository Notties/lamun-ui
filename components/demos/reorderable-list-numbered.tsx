"use client"

import * as React from "react"

import {
  type ReorderableItem,
  ReorderableList,
} from "@/components/arc/reorderable-list/reorderable-list"

export default function ReorderableListNumberedDemo() {
  const [steps, setSteps] = React.useState<ReorderableItem[]>([
    { id: "check", title: "Check stock", detail: "Warehouse" },
    { id: "pack", title: "Pack", detail: "Warehouse" },
    { id: "ship", title: "Ship", detail: "Courier" },
  ])

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <ReorderableList label="Steps" items={steps} onReorder={setSteps} />
      <p className="text-sm text-muted-foreground">
        {steps.map((step) => step.title).join(", then ")}
      </p>
    </div>
  )
}
