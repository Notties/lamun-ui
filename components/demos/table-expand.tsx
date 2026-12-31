"use client"

import * as React from "react"
import { AltArrowRightIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const orders = [
  {
    id: "1042",
    customer: "Northwind",
    items: ["2 × Receipt printer", "1 × Paper roll, box of 50"],
  },
  { id: "1041", customer: "Sunrise Cafe", items: ["1 × Cash drawer"] },
]

export default function TableExpandDemo() {
  const [open, setOpen] = React.useState("1042")

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="w-10">
            <span className="sr-only">Open</span>
          </TableHead>
          <TableHead>Order</TableHead>
          <TableHead>Customer</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map(({ id, customer, items }) => (
          <React.Fragment key={id}>
            <TableRow className="has-aria-expanded:bg-transparent">
              <TableCell className="py-1">
                <Button
                  size="icon-xs"
                  variant="ghost"
                  aria-label={`Items in order ${id}`}
                  aria-expanded={open === id}
                  onClick={() => setOpen(open === id ? "" : id)}
                >
                  <AltArrowRightIcon
                    className={
                      open === id
                        ? "size-3 rotate-90 transition-transform"
                        : "size-3 transition-transform"
                    }
                  />
                </Button>
              </TableCell>
              <TableCell>{id}</TableCell>
              <TableCell>{customer}</TableCell>
            </TableRow>
            {open === id && (
              <TableRow className="bg-muted hover:bg-muted">
                <TableCell />
                <TableCell colSpan={2} className="text-muted-foreground">
                  {items.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </TableCell>
              </TableRow>
            )}
          </React.Fragment>
        ))}
      </TableBody>
    </Table>
  )
}
