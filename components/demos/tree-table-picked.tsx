"use client"

import * as React from "react"

import {
  TreeTable,
  type TreeTableColumn,
  type TreeTableRow,
} from "@/components/arc/tree-table/tree-table"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

type Item = { name: string; size: number }
const columns: TreeTableColumn<Item>[] = [
  {
    id: "name",
    header: "Name",
    cell: (item) => item.name,
    sortValue: (item) => item.name,
    width: "minmax(0, 2fr)",
  },
  {
    id: "size",
    header: "Size",
    cell: (item) => `${item.size} MB`,
    sortValue: (item) => item.size,
    align: "end",
    width: "96px",
  },
]
const rows: TreeTableRow<Item>[] = [
  {
    id: "photos",
    data: { name: "Photos", size: 96 },
    children: [
      { id: "shop", data: { name: "Shop front.jpg", size: 54 } },
      { id: "menu", data: { name: "Menu.jpg", size: 42 } },
    ],
  },
  {
    id: "papers",
    data: { name: "Papers", size: 12 },
    children: [
      { id: "lease", data: { name: "Lease.pdf", size: 9 } },
      { id: "tax", data: { name: "Tax 2026.pdf", size: 3 } },
    ],
  },
]
const files = rows.flatMap((row) => row.children ?? [])

export default function TreeTablePickedDemo() {
  const [picked, setPicked] = React.useState(["shop"])
  const size = files.reduce(
    (sum, file) => sum + (picked.includes(file.id) ? file.data.size : 0),
    0
  )

  return (
    <div className="flex w-full flex-col gap-3">
      <TreeTable
        label="Files"
        rows={rows}
        columns={columns}
        rowLabel={(item) => item.name}
        selectable
        selected={picked}
        onSelectedChange={setPicked}
        defaultExpanded={["photos", "papers"]}
        onRowActivate={(row) => toast(`${row.data.name}, ${row.data.size} MB`)}
      />
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" role="status">
          {size} MB picked
        </p>
        <Button size="sm" disabled={size === 0}>
          Download
        </Button>
      </div>
    </div>
  )
}
