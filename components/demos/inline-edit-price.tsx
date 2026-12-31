"use client"

import * as React from "react"

import { InlineEdit } from "@/components/arc/inline-edit/inline-edit"

export default function InlineEditPriceDemo() {
  const [price, setPrice] = React.useState("5900")

  return (
    <div className="flex w-full max-w-xs items-center justify-between gap-4 rounded-lg bg-card py-2 pr-2 pl-4 text-sm ring-1 ring-border">
      Receipt printer
      <span className="flex w-32 flex-none items-center gap-1">
        ฿
        <InlineEdit
          variant="body"
          label="Price of the receipt printer"
          value={price}
          validate={(next) =>
            Number(next.replace(/,/g, "")) > 0 ? null : "Enter a price above 0"
          }
          onSave={(next) => setPrice(String(Number(next.replace(/,/g, ""))))}
        />
      </span>
    </div>
  )
}
