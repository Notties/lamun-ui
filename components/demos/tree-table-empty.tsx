"use client"

import * as React from "react"

import {
  TreeTable,
  type TreeTableColumn,
  type TreeTableRow,
} from "@/components/arc/tree-table/tree-table"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

type Item = { name: string; left: number }
const columns: TreeTableColumn<Item>[] = [
  { id: "name", header: "Shelf", cell: (item) => item.name },
  { id: "left", header: "Left", cell: (item) => item.left, align: "end", width: "80px" },
]
const shelves: TreeTableRow<Item>[] = Array.from({ length: 12 }, (_, index) => ({
  id: `shelf-${index}`,
  data: { name: `Shelf ${index + 1}`, left: 12 + ((index * 17) % 40) },
}))

export default function TreeTableEmptyDemo() {
  const [full, setFull] = React.useState(true)

  return (
    <div className="flex w-full flex-col gap-3">
      <Label className="flex items-center gap-2 text-sm">
        <Switch checked={full} onCheckedChange={setFull} />
        With stock
      </Label>
      <TreeTable
        label="Shelves"
        rows={full ? shelves : []}
        columns={columns}
        rowLabel={(item) => item.name}
        maxHeight={240}
        emptyState="No shelf has anything on it"
      />
    </div>
  )
}
