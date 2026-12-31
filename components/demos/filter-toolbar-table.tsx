"use client"

import * as React from "react"
import { CheckCircleIcon, ShopIcon } from "@solar-icons/react/linear"

import {
  type FilterChip,
  type FilterField,
  FilterToolbar,
} from "@/components/arc/filter-toolbar/filter-toolbar"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const orders = [
  { id: "1042", customer: "Northwind", status: "Paid", branch: "Rama 9" },
  { id: "1043", customer: "ร้านริมน้ำ", status: "Due", branch: "Chiang Mai" },
  { id: "1044", customer: "Atlas", status: "Paid", branch: "Chiang Mai" },
  { id: "1045", customer: "Harbour Cafe", status: "Due", branch: "Rama 9" },
]
const count = (key: "status" | "branch", value: string) =>
  orders.filter((order) => order[key] === value).length
const fields: FilterField[] = [
  {
    id: "status",
    label: "Status",
    icon: <CheckCircleIcon className="size-4" />,
    options: ["Paid", "Due"].map((value) => ({ value, hint: count("status", value) })),
  },
  {
    id: "branch",
    label: "Branch",
    icon: <ShopIcon className="size-4" />,
    options: ["Rama 9", "Chiang Mai"].map((value) => ({
      value,
      hint: count("branch", value),
    })),
  },
]

export default function FilterToolbarTableDemo() {
  const [filters, setFilters] = React.useState<FilterChip[]>([
    { id: "status", label: "Status", value: "Due" },
  ])
  const rows = orders.filter((order) =>
    filters.every((filter) => order[filter.id as "status" | "branch"] === filter.value)
  )

  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <FilterToolbar
        filters={filters}
        onRemove={(id) => setFilters((all) => all.filter((chip) => chip.id !== id))}
        onClearAll={() => setFilters([])}
        addFilter={{
          fields,
          onAdd: (added) =>
            setFilters((all) => [...all.filter((chip) => chip.id !== added.id), added]),
        }}
      />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Branch</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="tabular-nums">{order.id}</TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>{order.branch}</TableCell>
              <TableCell className="text-right">
                <Badge variant={order.status === "Paid" ? "success" : "warning"}>
                  {order.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} className="py-8 text-center text-muted-foreground">
                No order fits all of these
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
