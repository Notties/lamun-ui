"use client"

import * as React from "react"

import { Pagination } from "@/components/arc/pagination/pagination"

export default function PaginationDemo() {
  const [page, setPage] = React.useState(3)

  return <Pagination page={page} pageCount={12} onPageChange={setPage} />
}
