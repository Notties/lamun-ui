"use client"

import { SortableDataTable } from "@/components/arc/sortable-data-table/sortable-data-table"
import { Badge } from "@/components/ui/badge"

const orders = [
  { id: "1042", customer: "Northwind", total: 18400, status: "Paid" },
  { id: "1043", customer: "ร้านริมน้ำ", total: 7350, status: "Due" },
  { id: "1044", customer: "Atlas", total: 42100, status: "Paid" },
]

export default function SortableDataTableColumnsDemo() {
  return (
    <div className="w-full">
      <SortableDataTable
        caption="Orders"
        rows={orders}
        rowKey="id"
        defaultSort={{ key: "total", direction: "desc" }}
        columns={[
          { key: "customer", label: "Customer" },
          {
            key: "status",
            label: "Status",
            sortable: false,
            render: (value) => (
              <Badge variant={value === "Paid" ? "success" : "warning"}>
                {String(value)}
              </Badge>
            ),
          },
          {
            key: "total",
            label: "Total",
            numeric: true,
            render: (value) => `฿${Number(value).toLocaleString("en-US")}`,
          },
        ]}
      />
    </div>
  )
}
