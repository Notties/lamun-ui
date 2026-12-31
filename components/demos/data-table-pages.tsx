"use client"

import * as React from "react"

import { Card } from "@/components/ui/card"
import {
  DataTable,
  DataTableFooter,
  DataTablePages,
  sortRows,
  type DataTableColumn,
  type DataTableSort,
} from "@/components/ui/data-table"

type Order = { id: string; city: string; total: number }

const cities = ["Bangkok", "Chiang Mai", "Khon Kaen", "Phuket"]
const orders: Order[] = Array.from({ length: 134 }, (_, index) => ({
  id: `ORD-${1001 + index}`,
  city: cities[(index * 7) % 4],
  total: 250 + ((index * 1373) % 9700),
}))

const columns: DataTableColumn<Order>[] = [
  { id: "id", header: "Order", cell: ({ id }) => id, sort: ({ id }) => id, first: "descending", className: "tabular-nums" },
  { id: "city", header: "City", cell: ({ city }) => city, sort: ({ city }) => city },
  {
    id: "total",
    header: "Total",
    cell: ({ total }) => `฿${total.toLocaleString("en-US")}`,
    sort: ({ total }) => total,
    first: "descending",
    align: "end",
  },
]
const size = 10

export default function DataTablePagesDemo() {
  const [sort, setSort] = React.useState<DataTableSort>({ column: "id", descending: true })
  const [page, setPage] = React.useState(1)
  // Sorted as a whole first: each page is a piece of that.
  const rows = sortRows(orders, columns, sort)
  const first = (page - 1) * size
  const shown = rows.slice(first, first + size)

  return (
    <Card className="w-full max-w-xl gap-0 py-0">
      <DataTable
        label="Orders"
        columns={columns}
        rows={shown}
        rowKey={({ id }) => id}
        sort={sort}
        onSortChange={(next) => {
          setSort(next)
          setPage(1)
        }}
      />
      <DataTableFooter className="pr-1 pl-3">
        <span role="status">
          {first + 1}–{first + shown.length} of {rows.length}
        </span>
        <DataTablePages page={page} pageCount={Math.ceil(rows.length / size)} onPageChange={setPage} />
      </DataTableFooter>
    </Card>
  )
}
