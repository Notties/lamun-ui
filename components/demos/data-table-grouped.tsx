"use client"

import * as React from "react"

import { DataTable, type DataTableColumn, type DataTableSort } from "@/components/ui/data-table"

type Item = { id: string; name: string; kind: "Paper" | "Packing" | "Devices"; left: number }

const kinds: Item["kind"][] = ["Paper", "Packing", "Devices"]

const items: Item[] = [
  { id: "a4", name: "A4 paper", kind: "Paper", left: 42 },
  { id: "till", name: "Till rolls", kind: "Paper", left: 8 },
  { id: "labels", name: "Price labels", kind: "Paper", left: 30 },
  { id: "boxes", name: "Small boxes", kind: "Packing", left: 120 },
  { id: "tape", name: "Packing tape", kind: "Packing", left: 15 },
  { id: "scanner", name: "Barcode scanner", kind: "Devices", left: 4 },
  { id: "printer", name: "Label printer", kind: "Devices", left: 2 },
]

const columns: DataTableColumn<Item>[] = [
  { id: "name", header: "Item", cell: ({ name }) => name, sort: ({ name }) => name },
  { id: "left", header: "In stock", cell: ({ left }) => left, sort: ({ left }) => left, align: "end" },
]

export default function DataTableGroupedDemo() {
  const [sort, setSort] = React.useState<DataTableSort>({ column: "left", descending: false })
  return (
    <DataTable
      label="Shop supplies"
      columns={columns}
      rows={kinds.flatMap((kind) => items.filter((item) => item.kind === kind))}
      rowKey={({ id }) => id}
      sort={sort}
      onSortChange={setSort}
      group={{
        of: ({ kind }) => kind,
        heading: (kind, rows) => (
          <>
            {kind} <span className="ml-1 font-normal text-muted-foreground tabular-nums">{rows.length} items</span>
          </>
        ),
      }}
      className="w-full max-w-md"
    />
  )
}
