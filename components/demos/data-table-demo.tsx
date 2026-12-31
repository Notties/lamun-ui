"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import {
  DataTable,
  DataTableFooter,
  type DataTableColumn,
  type DataTableSort,
} from "@/components/ui/data-table"

type Order = { id: string; customer: string; status: "Open" | "Packed" | "Sent"; day: number; total: number }

const orders: Order[] = [
  { id: "1042", customer: "Northwind", status: "Open", day: 14, total: 13963 },
  { id: "1041", customer: "Sunrise Cafe", status: "Packed", day: 13, total: 2450 },
  { id: "1040", customer: "Baan Suan", status: "Sent", day: 13, total: 780 },
  { id: "1039", customer: "River Books", status: "Sent", day: 11, total: 4120 },
]
const looks = { Open: "warning", Packed: "info", Sent: "success" } as const
const statuses = Object.keys(looks)

const columns: DataTableColumn<Order>[] = [
  { id: "id", header: "Order", cell: ({ id }) => id, sort: ({ id }) => id, opens: true, className: "tabular-nums" },
  { id: "customer", header: "Customer", cell: ({ customer }) => customer, sort: ({ customer }) => customer },
  {
    id: "status",
    header: "Status",
    cell: ({ status }) => <Badge variant={looks[status]}>{status}</Badge>,
    // By how far along it is, not by the alphabet.
    sort: ({ status }) => statuses.indexOf(status),
  },
  { id: "day", header: "Placed", cell: ({ day }) => `${day} Oct`, sort: ({ day }) => day, first: "descending" },
  {
    id: "total",
    header: "Total",
    cell: ({ total }) => `฿${total.toLocaleString("en-US")}`,
    sort: ({ total }) => total,
    first: "descending",
    align: "end",
  },
]

export default function DataTableDemo() {
  const [sort, setSort] = React.useState<DataTableSort>({ column: "day", descending: true })
  const [open, setOpen] = React.useState<string>()

  return (
    <div className="w-full">
      <DataTable
        label="Orders"
        columns={columns}
        rows={orders}
        rowKey={({ id }) => id}
        sort={sort}
        onSortChange={setSort}
        onOpen={({ id }) => setOpen(id)}
        current={open}
      />
      <DataTableFooter className="px-3">
        <span>{orders.length} orders</span>
        <span>{open ? `Order ${open} is open` : "Press a row to open it"}</span>
      </DataTableFooter>
    </div>
  )
}
