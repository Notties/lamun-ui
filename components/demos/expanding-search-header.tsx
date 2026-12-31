"use client"

import * as React from "react"

import { ExpandingSearch } from "@/components/arc/expanding-search/expanding-search"

const pages = ["Orders", "Stock", "Customers", "Reports", "Settings"].map((title) => ({
  id: title,
  title,
}))

export default function ExpandingSearchHeaderDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex h-14 w-full max-w-sm items-center justify-between rounded-lg bg-card px-4 ring-1 ring-border">
      <p
        className={
          open
            ? "text-sm font-medium whitespace-nowrap opacity-0 transition-opacity"
            : "text-sm font-medium whitespace-nowrap transition-opacity"
        }
      >
        Rama 9 branch
      </p>
      <ExpandingSearch
        label="Search pages"
        expandedWidth={300}
        items={pages}
        onExpandedChange={setOpen}
      />
    </div>
  )
}
