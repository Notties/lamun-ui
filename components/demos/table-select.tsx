"use client"

import * as React from "react"
import { ArchiveIcon, PrinterIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const orders = [
  { id: "1042", customer: "Northwind", total: 13963 },
  { id: "1041", customer: "Sunrise Cafe", total: 2450 },
  { id: "1040", customer: "Baan Suan", total: 780 },
]

export default function TableSelectDemo() {
  const [picked, setPicked] = React.useState(["1041"])
  const all = picked.length === orders.length

  return (
    <div className="w-full">
      <div className="flex h-10 items-center justify-between px-3 text-sm">
        {picked.length > 0 ? (
          <>
            <span aria-live="polite">{picked.length} selected</span>
            <span className="flex gap-1">
              <Button size="sm" variant="ghost">
                <PrinterIcon data-icon="inline-start" />
                Print
              </Button>
              <Button size="sm" variant="ghost">
                <ArchiveIcon data-icon="inline-start" />
                Archive
              </Button>
            </span>
          </>
        ) : (
          <span className="font-medium">Orders</span>
        )}
      </div>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-8">
              <Checkbox
                aria-label="Select all orders"
                checked={all || (picked.length > 0 && "indeterminate")}
                onCheckedChange={() => setPicked(all ? [] : orders.map(({ id }) => id))}
              />
            </TableHead>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map(({ id, customer, total }) => {
            const checked = picked.includes(id)
            return (
              <TableRow key={id} data-state={checked ? "selected" : undefined}>
                <TableCell>
                  <Checkbox
                    aria-label={`Select order ${id}`}
                    checked={checked}
                    onCheckedChange={() =>
                      setPicked(
                        checked ? picked.filter((one) => one !== id) : [...picked, id]
                      )
                    }
                  />
                </TableCell>
                <TableCell>{id}</TableCell>
                <TableCell>{customer}</TableCell>
                <TableCell className="text-right tabular-nums">
                  ฿{total.toLocaleString("en-US")}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
