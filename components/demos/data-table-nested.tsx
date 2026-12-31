"use client"

import * as React from "react"

import { DataTable, nestRows, sortRows, type DataTableColumn, type DataTableSort } from "@/components/ui/data-table"

type Category = { id: string; name: string; parent?: string; items: number }

const categories: Category[] = [
  { id: "supplies", name: "Shop supplies", items: 48 },
  { id: "paper", name: "Paper", parent: "supplies", items: 31 },
  { id: "till", name: "Till rolls", parent: "paper", items: 12 },
  { id: "labels", name: "Labels", parent: "paper", items: 19 },
  { id: "packing", name: "Packing", parent: "supplies", items: 17 },
  { id: "devices", name: "Devices", items: 26 },
  { id: "scanners", name: "Scanners", parent: "devices", items: 9 },
  { id: "printers", name: "Printers", parent: "devices", items: 17 },
]

const columns: DataTableColumn<Category>[] = [
  { id: "name", header: "Category", cell: ({ name }) => name, sort: ({ name }) => name, opens: true },
  { id: "items", header: "Items", cell: ({ items }) => items, sort: ({ items }) => items, first: "descending", align: "end" },
]

export default function DataTableNestedDemo() {
  const [sort, setSort] = React.useState<DataTableSort>({ column: "name", descending: false })
  const [shut, setShut] = React.useState<string[]>(["devices"])
  const nested = nestRows(categories, {
    rowKey: ({ id }) => id,
    parentKey: ({ parent }) => parent,
    order: (level) => sortRows(level, columns, sort),
    shut,
  })
  const nestOf = new Map(nested.map(({ row, nest }) => [row, nest]))

  return (
    <DataTable
      label="Categories"
      columns={columns}
      rows={nested.map(({ row }) => row)}
      rowKey={({ id }) => id}
      sort={sort}
      onSortChange={setSort}
      nest={(row) => nestOf.get(row)}
      onNestChange={({ id }, open) => setShut(open ? shut.filter((other) => other !== id) : [...shut, id])}
      labels={{ nest: ({ name }) => `Categories in ${name}` }}
      className="w-full max-w-md"
    />
  )
}
