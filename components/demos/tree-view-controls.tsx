"use client"

import * as React from "react"

import { type TreeNode, TreeView } from "@/components/arc/tree-view/tree-view"
import { Button } from "@/components/ui/button"

const nodes: TreeNode[] = [
  {
    id: "stationery",
    label: "เครื่องเขียน",
    children: [
      {
        id: "pens",
        label: "ปากกา",
        children: [
          { id: "gel", label: "ปากกาเจล" },
          { id: "ball", label: "ปากกาลูกลื่น" },
        ],
      },
      { id: "paper", label: "กระดาษ" },
    ],
  },
  {
    id: "office",
    label: "ของใช้สำนักงาน",
    children: [
      { id: "files", label: "แฟ้ม" },
      { id: "tape", label: "เทป" },
    ],
  },
]
const all = ["stationery", "pens", "office"]

export default function TreeViewControlsDemo() {
  const [open, setOpen] = React.useState(["stationery"])

  return (
    <div className="flex w-full max-w-xs flex-col items-start gap-3">
      <Button
        size="sm"
        variant="outline"
        onClick={() => setOpen(open.length === all.length ? [] : all)}
      >
        {open.length === all.length ? "ปิดทั้งหมด" : "เปิดทั้งหมด"}
      </Button>
      <div className="w-full">
        <TreeView
          aria-label="หมวดสินค้า"
          nodes={nodes}
          expandedIds={open}
          onExpandedChange={setOpen}
        />
      </div>
    </div>
  )
}
