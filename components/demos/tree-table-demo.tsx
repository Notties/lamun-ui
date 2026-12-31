"use client"

import {
  TreeTable,
  type TreeTableColumn,
  type TreeTableRow,
} from "@/components/arc/tree-table/tree-table"

type Item = { name: string; size: number; owner: string }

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
  { id: "owner", header: "Owner", cell: (item) => item.owner, hideBelow: 520 },
]

const rows: TreeTableRow<Item>[] = [
  {
    id: "design",
    data: { name: "Design", size: 128, owner: "Maya" },
    children: [
      { id: "tokens", data: { name: "tokens.fig", size: 46, owner: "Maya" } },
      { id: "icons", data: { name: "icons.fig", size: 82, owner: "Leo" } },
    ],
  },
  {
    id: "docs",
    data: { name: "Docs", size: 24, owner: "Sara" },
    children: [{ id: "readme", data: { name: "README.md", size: 1, owner: "Sara" } }],
  },
]

export default function TreeTableDemo() {
  return (
    <div className="w-full">
      <TreeTable
        label="Files"
        rows={rows}
        columns={columns}
        selectable
        rowLabel={(item) => item.name}
        defaultExpanded={["design"]}
      />
    </div>
  )
}
