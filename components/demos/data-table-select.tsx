"use client"

import * as React from "react"
import { ArchiveIcon, PrinterIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { DataTable, DataTableSelection, type DataTableColumn } from "@/components/ui/data-table"

type Invoice = { id: string; customer: string; due: string; total: number }

const invoices: Invoice[] = [
  { id: "INV-208", customer: "Northwind", due: "30 Oct", total: 13963 },
  { id: "INV-207", customer: "Sunrise Cafe", due: "28 Oct", total: 2450 },
  { id: "INV-206", customer: "Baan Suan", due: "28 Oct", total: 780 },
]

const columns: DataTableColumn<Invoice>[] = [
  { id: "id", header: "Invoice", cell: ({ id }) => id, className: "tabular-nums" },
  { id: "customer", header: "Customer", cell: ({ customer }) => customer },
  { id: "due", header: "Due", cell: ({ due }) => due },
  { id: "total", header: "Total", cell: ({ total }) => `฿${total.toLocaleString("en-US")}`, align: "end" },
]

export default function DataTableSelectDemo() {
  const [picked, setPicked] = React.useState(["INV-207"])

  return (
    <div className="w-full">
      <div className="mb-2 flex min-h-8 items-center px-3">
        {picked.length > 0 ? (
          <DataTableSelection aria-label="Ticked invoices">
            <span className="mr-auto tabular-nums" aria-live="polite">
              {picked.length} selected
            </span>
            <Button size="sm" variant="outline">
              <PrinterIcon data-icon="inline-start" />
              Print
            </Button>
            <Button size="sm" variant="outline">
              <ArchiveIcon data-icon="inline-start" />
              Archive
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setPicked([])}>
              Clear
            </Button>
          </DataTableSelection>
        ) : (
          <p className="text-sm font-medium">Invoices</p>
        )}
      </div>
      <DataTable
        label="Invoices"
        columns={columns}
        rows={invoices}
        rowKey={({ id }) => id}
        selected={picked}
        onSelectedChange={setPicked}
        labels={{ all: "Select all invoices", row: ({ id }) => `Select ${id}` }}
      />
    </div>
  )
}
