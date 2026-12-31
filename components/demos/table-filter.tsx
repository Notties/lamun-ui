"use client"

import * as React from "react"
import {
  AltArrowLeftIcon,
  AltArrowRightIcon,
  MagnifierIcon,
} from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const customers = [
  { name: "Northwind", city: "Bangkok", status: "Active" },
  { name: "Sunrise Cafe", city: "Chiang Mai", status: "Active" },
  { name: "Baan Suan", city: "Phuket", status: "Paused" },
  { name: "River Books", city: "Bangkok", status: "Active" },
  { name: "Green Market", city: "Khon Kaen", status: "Paused" },
  { name: "Hill Coffee", city: "Chiang Mai", status: "Active" },
  { name: "Sea Breeze", city: "Phuket", status: "Active" },
]
const perPage = 3

export default function TableFilterDemo() {
  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState("all")
  const [page, setPage] = React.useState(0)
  const found = customers.filter(
    (one) =>
      (status === "all" || one.status === status) &&
      `${one.name} ${one.city}`.toLowerCase().includes(query.toLowerCase())
  )
  const pages = Math.max(1, Math.ceil(found.length / perPage))
  const rows = found.slice(page * perPage, page * perPage + perPage)

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <InputGroup className="max-w-56">
          <InputGroupAddon>
            <MagnifierIcon />
          </InputGroupAddon>
          <InputGroupInput
            placeholder="Name or city"
            aria-label="Search customers"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(0)
            }}
          />
        </InputGroup>
        <Select
          value={status}
          onValueChange={(value) => {
            setStatus(value)
            setPage(0)
          }}
        >
          <SelectTrigger aria-label="Status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Paused">Paused</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Customer</TableHead>
            <TableHead>City</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell>{row.name}</TableCell>
              <TableCell className="text-muted-foreground">{row.city}</TableCell>
              <TableCell>
                <Badge variant={row.status === "Active" ? "success" : "default"}>
                  {row.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
          {rows.length === 0 && (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                No customers match.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span aria-live="polite">{found.length} customers</span>
        <span className="flex items-center gap-1">
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Previous page"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            <AltArrowLeftIcon />
          </Button>
          {page + 1} of {pages}
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Next page"
            disabled={page + 1 >= pages}
            onClick={() => setPage(page + 1)}
          >
            <AltArrowRightIcon />
          </Button>
        </span>
      </div>
    </div>
  )
}
