"use client"

import * as React from "react"

import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const start = [
  { name: "Receipt printer", count: 2, price: 5900 },
  { name: "Paper roll", count: 10, price: 25 },
]

export default function TableEditDemo() {
  const [lines, setLines] = React.useState(start)
  const total = lines.reduce((sum, line) => sum + line.count * line.price, 0)

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Item</TableHead>
          <TableHead className="w-24 text-right">Count</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {lines.map((line, index) => (
          <TableRow key={line.name}>
            <TableCell>{line.name}</TableCell>
            <TableCell className="py-1">
              <Input
                inputMode="numeric"
                aria-label={`Count of ${line.name}`}
                className="h-8 border-transparent bg-transparent text-right tabular-nums"
                value={line.count}
                onChange={(event) =>
                  setLines(
                    lines.with(index, {
                      ...line,
                      count: Number(event.target.value.replace(/\D/g, "")),
                    })
                  )
                }
              />
            </TableCell>
            <TableCell className="text-right tabular-nums">
              ฿{(line.count * line.price).toLocaleString("en-US")}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right tabular-nums">
            ฿{total.toLocaleString("en-US")}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
