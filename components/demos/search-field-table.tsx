"use client"

import * as React from "react"

import { SearchField } from "@/components/arc/search-field/search-field"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const rows = [
  ["SKU-104", "กระดาษ A4 80 แกรม", "฿125"],
  ["SKU-118", "ปากกาเจล 0.5 น้ำเงิน", "฿25"],
  ["SKU-207", "แฟ้มห่วง 3 นิ้ว", "฿89"],
  ["SKU-311", "เทปใส 1 นิ้ว", "฿18"],
]

export default function SearchFieldTableDemo() {
  const [query, setQuery] = React.useState("")
  const found = rows.filter((row) =>
    row.join(" ").toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <SearchField
        label="ค้นหาสินค้า"
        placeholder="ชื่อหรือรหัส"
        value={query}
        onValueChange={setQuery}
      />
      <div className="min-h-44">
        {found.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>รหัส</TableHead>
                <TableHead>สินค้า</TableHead>
                <TableHead className="text-right">ราคา</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {found.map(([code, name, price]) => (
                <TableRow key={code}>
                  <TableCell className="text-muted-foreground">{code}</TableCell>
                  <TableCell>{name}</TableCell>
                  <TableCell className="text-right tabular-nums">{price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="py-10 text-center text-sm text-muted-foreground">
            ไม่เจอ “{query}” ลองพิมพ์ให้สั้นลง
          </p>
        )}
      </div>
    </div>
  )
}
