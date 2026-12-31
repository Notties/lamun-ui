"use client"

import * as React from "react"

import {
  type ReorderableItem,
  ReorderableList,
} from "@/components/arc/reorderable-list/reorderable-list"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const start: ReorderableItem[] = [
  { id: "home", title: "Home" },
  { id: "orders", title: "Orders" },
  { id: "stock", title: "Stock" },
  { id: "reports", title: "Reports" },
]

export default function ReorderableListSaveDemo() {
  const [saved, setSaved] = React.useState(start)
  const [items, setItems] = React.useState(start)
  const changed = items.some((item, index) => item.id !== saved[index].id)

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <ReorderableList label="Menu order" items={items} onReorder={setItems} />
      <div className="flex justify-end gap-2">
        <Button
          size="sm"
          variant="ghost"
          onClick={() =>
            setItems([...items].sort((a, b) => a.title.localeCompare(b.title)))
          }
        >
          Sort A to Z
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={!changed}
          onClick={() => setItems(saved)}
        >
          Undo
        </Button>
        <Button
          size="sm"
          disabled={!changed}
          onClick={() => {
            setSaved(items)
            toast.success("Menu order saved")
          }}
        >
          Save
        </Button>
      </div>
    </div>
  )
}
