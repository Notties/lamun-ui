"use client"

import * as React from "react"

import { Pagination } from "@/components/arc/pagination/pagination"
import {
  type SortState,
  SortableDataTable,
} from "@/components/arc/sortable-data-table/sortable-data-table"

const cities = ["Bangkok", "Chiang Mai", "Phuket", "Khon Kaen"]
const orders = Array.from({ length: 48 }, (_, index) => ({
  id: `ORD-${1001 + index}`,
  city: cities[(index * 7) % 4],
  total: 250 + ((index * 1373) % 9700),
}))
const size = 6

export default function SortableDataTablePagesDemo() {
  const [page, setPage] = React.useState(1)
  const [sort, setSort] = React.useState<SortState>({ key: "total", direction: "desc" })
  const sorted = [...orders].sort((a, b) => {
    const [first, second] = [a[sort.key as "id"], b[sort.key as "id"]]
    return (
      (first < second ? -1 : first > second ? 1 : 0) * (sort.direction === "asc" ? 1 : -1)
    )
  })

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="w-full">
        <SortableDataTable
          caption="All orders"
          rows={sorted.slice((page - 1) * size, page * size)}
          rowKey="id"
          defaultSort={sort}
          onSortChange={(next) => {
            setSort(next)
            setPage(1)
          }}
          columns={[
            { key: "id", label: "Order" },
            { key: "city", label: "City" },
            {
              key: "total",
              label: "Total",
              numeric: true,
              render: (value) => `฿${Number(value).toLocaleString("en-US")}`,
            },
          ]}
        />
      </div>
      <Pagination
        page={page}
        pageCount={orders.length / size}
        onPageChange={setPage}
        label="Pages of orders"
      />
    </div>
  )
}
