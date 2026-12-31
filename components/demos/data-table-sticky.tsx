"use client"

import * as React from "react"

import { Card } from "@/components/ui/card"
import { DataTable, DataTableFooter, type DataTableColumn, type DataTableSort } from "@/components/ui/data-table"

type Item = { code: string; name: string; left: number }

const names = ["Till roll", "Barcode labels", "Packing tape", "Bubble wrap", "Card reader", "Cash drawer"]
const items: Item[] = Array.from({ length: 24 }, (_, index) => ({
  code: `SKU-${String(100 + index * 7)}`,
  name: `${names[index % names.length]} ${["S", "M", "L", "XL"][Math.floor(index / names.length)]}`,
  left: (index * 37) % 120,
}))

const columns: DataTableColumn<Item>[] = [
  { id: "code", header: "Code", cell: ({ code }) => code, sort: ({ code }) => code, className: "tabular-nums" },
  { id: "name", header: "Item", cell: ({ name }) => name, sort: ({ name }) => name },
  { id: "left", header: "In stock", cell: ({ left }) => left, sort: ({ left }) => left, align: "end" },
]

export default function DataTableStickyDemo() {
  const [sort, setSort] = React.useState<DataTableSort>({ column: "left", descending: false })

  return (
    <Card className="h-76 w-full max-w-md gap-0 py-0">
      <DataTable
        sticky
        label="Stock"
        columns={columns}
        rows={items}
        rowKey={({ code }) => code}
        sort={sort}
        onSortChange={setSort}
        className="flex-1"
      />
      <DataTableFooter className="shrink-0 px-3">
        <span>{items.length} items</span>
      </DataTableFooter>
    </Card>
  )
}
