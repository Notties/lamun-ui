"use client"

import * as React from "react"

import {
  TreeTable,
  type TreeTableColumn,
  type TreeTableRow,
  collectExpandableIds,
} from "@/components/arc/tree-table/tree-table"
import { Button } from "@/components/ui/button"

type Line = { name: string; amount: number }
const columns: TreeTableColumn<Line>[] = [
  { id: "name", header: "หมวด", cell: (line) => line.name, width: "minmax(0, 2fr)" },
  {
    id: "amount",
    header: "งบ",
    cell: (line) => `฿${line.amount.toLocaleString("en-US")}`,
    sortValue: (line) => line.amount,
    align: "end",
    width: "120px",
  },
]
const rows: TreeTableRow<Line>[] = [
  {
    id: "shop",
    data: { name: "หน้าร้าน", amount: 86000 },
    children: [
      { id: "rent", data: { name: "ค่าเช่า", amount: 60000 } },
      {
        id: "power",
        data: { name: "ค่าไฟ", amount: 26000 },
        children: [
          { id: "air", data: { name: "แอร์", amount: 18000 } },
          { id: "light", data: { name: "ไฟและป้าย", amount: 8000 } },
        ],
      },
    ],
  },
  {
    id: "people",
    data: { name: "พนักงาน", amount: 124000 },
    children: [
      { id: "full", data: { name: "ประจำ", amount: 96000 } },
      { id: "part", data: { name: "พาร์ตไทม์", amount: 28000 } },
    ],
  },
]
const all = collectExpandableIds(rows)

export default function TreeTableControlsDemo() {
  const [open, setOpen] = React.useState(["shop"])

  return (
    <div className="flex w-full flex-col gap-3">
      <Button
        size="sm"
        variant="outline"
        className="self-start"
        onClick={() => setOpen(open.length === all.length ? [] : all)}
      >
        {open.length === all.length ? "ปิดทั้งหมด" : "เปิดทั้งหมด"}
      </Button>
      <TreeTable
        label="งบเดือนตุลาคม"
        rows={rows}
        columns={columns}
        rowLabel={(line) => line.name}
        expanded={open}
        onExpandedChange={setOpen}
        defaultSort={{ columnId: "amount", direction: "descending" }}
      />
    </div>
  )
}
