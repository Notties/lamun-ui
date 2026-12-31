"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"

const orders = [
  {
    id: "1042",
    customer: "Northwind",
    total: "฿13,963",
    address: "99/1 Rama IX Road, Bangkok",
  },
  {
    id: "1041",
    customer: "Sunrise Cafe",
    total: "฿2,450",
    address: "12 Nimman Road, Chiang Mai",
  },
  { id: "1040", customer: "Baan Suan", total: "฿780", address: "8 Beach Road, Phuket" },
]

export default function SheetRowDemo() {
  const [open, setOpen] = React.useState(false)
  const [order, setOrder] = React.useState(orders[0])

  return (
    <div className="w-full max-w-md rounded-lg bg-card ring-1 ring-border">
      <Table>
        <TableBody>
          {orders.map((row) => (
            <TableRow
              key={row.id}
              data-state={open && row.id === order.id ? "selected" : undefined}
            >
              <TableCell>
                <button
                  type="button"
                  className="font-medium hover:underline"
                  onClick={() => {
                    setOrder(row)
                    setOpen(true)
                  }}
                >
                  Order {row.id}
                </button>
              </TableCell>
              <TableCell>{row.customer}</TableCell>
              <TableCell className="text-right tabular-nums">{row.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="sm:max-w-sm">
          <SheetHeader>
            <SheetTitle>Order {order.id}</SheetTitle>
            <SheetDescription>{order.customer}</SheetDescription>
          </SheetHeader>
          <dl className="grid grid-cols-[5rem_1fr] gap-y-3 px-5 text-sm">
            <dt className="text-muted-foreground">Total</dt>
            <dd>{order.total}</dd>
            <dt className="text-muted-foreground">Address</dt>
            <dd>{order.address}</dd>
          </dl>
          <SheetFooter>
            <Button>Print the receipt</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
