"use client"

import * as React from "react"

import { type TreeNode, TreeView } from "@/components/arc/tree-view/tree-view"

const pages: Record<string, string> = {
  open: "Lights, float in the till, sign outside. Doors at 10:00.",
  close: "Count the till, empty the bins, set the alarm. Out by 20:30.",
  refund: "Within 14 days, with the bill. Same card, or store credit.",
}
const nodes: TreeNode[] = [
  {
    id: "daily",
    label: "Every day",
    children: [
      { id: "open", label: "Opening" },
      { id: "close", label: "Closing" },
    ],
  },
  { id: "rules", label: "Rules", children: [{ id: "refund", label: "Refunds" }] },
]

export default function TreeViewPanelDemo() {
  const [page, setPage] = React.useState({ id: "open", label: "Opening" })

  return (
    <div className="grid w-full max-w-lg gap-4 sm:grid-cols-[11rem_1fr]">
      <TreeView
        aria-label="Handbook"
        nodes={nodes}
        defaultExpandedIds={["daily", "rules"]}
        onSelect={(node) => {
          if (pages[node.id]) setPage(node)
        }}
      />
      <div className="rounded-lg bg-card p-4 ring-1 ring-border" aria-live="polite">
        <p className="font-medium">{page.label}</p>
        <p className="mt-1 text-sm text-muted-foreground">{pages[page.id]}</p>
      </div>
    </div>
  )
}
