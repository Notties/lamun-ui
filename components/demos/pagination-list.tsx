"use client"

import * as React from "react"

import { Pagination } from "@/components/arc/pagination/pagination"

const items = Array.from({ length: 23 }, (_, index) => ({
  id: `INV-${2040 + index}`,
  total: 480 + ((index * 731) % 6200),
}))
const size = 5

export default function PaginationListDemo() {
  const [page, setPage] = React.useState(1)
  const first = (page - 1) * size
  const shown = items.slice(first, first + size)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <ul className="min-h-56 divide-y divide-border">
        {shown.map((item) => (
          <li key={item.id} className="flex justify-between py-3 text-sm">
            <span className="font-medium">{item.id}</span>
            <span className="tabular-nums">฿{item.total.toLocaleString("en-US")}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground tabular-nums" role="status">
          {first + 1} to {first + shown.length} of {items.length}
        </p>
        <Pagination
          label="Invoice pages"
          page={page}
          pageCount={Math.ceil(items.length / size)}
          onPageChange={setPage}
        />
      </div>
    </div>
  )
}
