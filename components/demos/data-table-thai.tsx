"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { DataTable, type DataTableColumn, type DataTableSort } from "@/components/ui/data-table"

type Leave = { id: string; name: string; kind: string; days: number; approved: boolean }

const leaves: Leave[] = [
  { id: "LV-031", name: "วราลี เพียรดี", kind: "ลาพักร้อน", days: 5, approved: false },
  { id: "LV-030", name: "กวิน สายธาร", kind: "ลากิจ", days: 1, approved: true },
  { id: "LV-029", name: "เอมอร ตั้งใจดี", kind: "ลาป่วย", days: 2, approved: true },
]

const columns: DataTableColumn<Leave>[] = [
  { id: "name", header: "ชื่อ", cell: ({ name }) => name, sort: ({ name }) => name },
  { id: "kind", header: "ประเภท", cell: ({ kind }) => kind, sort: ({ kind }) => kind },
  {
    id: "approved",
    header: "สถานะ",
    cell: ({ approved }) => <Badge variant={approved ? "success" : "warning"}>{approved ? "อนุมัติแล้ว" : "รออนุมัติ"}</Badge>,
    sort: ({ approved }) => Number(approved),
  },
  { id: "days", header: "จำนวน", cell: ({ days }) => `${days} วัน`, sort: ({ days }) => days, first: "descending", align: "end" },
]

export default function DataTableThaiDemo() {
  const [sort, setSort] = React.useState<DataTableSort>({ column: "name", descending: false })
  const [picked, setPicked] = React.useState<string[]>([])

  return (
    <DataTable
      // กวิน, วราลี, เอมอร: the vowel in front of the last one doesn't count.
      locale="th"
      label="ใบลา"
      columns={columns}
      rows={leaves}
      rowKey={({ id }) => id}
      sort={sort}
      onSortChange={setSort}
      selected={picked}
      onSelectedChange={setPicked}
      labels={{ all: "เลือกทุกใบ", row: ({ name }) => `เลือกใบลาของ${name}` }}
      className="w-full"
    />
  )
}
