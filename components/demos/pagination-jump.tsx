"use client"

import * as React from "react"

import { Pagination } from "@/components/arc/pagination/pagination"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function PaginationJumpDemo() {
  const [page, setPage] = React.useState(48)

  return (
    <div className="flex flex-col items-center gap-4">
      <Pagination
        label="Product pages"
        page={page}
        pageCount={320}
        onPageChange={setPage}
      />
      <form
        className="flex items-center gap-2 text-sm"
        onSubmit={(event) => {
          event.preventDefault()
          const next = Number(new FormData(event.currentTarget).get("page"))
          if (next) setPage(Math.min(320, Math.max(1, Math.round(next))))
        }}
      >
        <Label htmlFor="jump-to-page" className="font-normal text-muted-foreground">
          Go to page
        </Label>
        <Input
          id="jump-to-page"
          name="page"
          type="number"
          min={1}
          max={320}
          placeholder="1 to 320"
          className="w-28"
        />
        <Button type="submit" size="sm" variant="outline">
          Go
        </Button>
      </form>
    </div>
  )
}
