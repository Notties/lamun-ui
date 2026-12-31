"use client"

import * as React from "react"

import { Pagination } from "@/components/arc/pagination/pagination"

export default function PaginationShortDemo() {
  const [page, setPage] = React.useState(1)

  return (
    <Pagination label="Short list" page={page} pageCount={4} onPageChange={setPage} />
  )
}
