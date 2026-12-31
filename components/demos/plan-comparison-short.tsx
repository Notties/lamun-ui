import { CheckCircleIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const lines = [
  { name: "จำนวนสาขา", shop: "1", chain: "ไม่จำกัด" },
  { name: "พนักงาน", shop: "10 คน", chain: "ไม่จำกัด" },
  { name: "โอนสต็อกข้ามสาขา", shop: false, chain: true },
  { name: "ใบกำกับภาษี", shop: true, chain: true },
]
const cell = (value: string | boolean) =>
  typeof value === "string" ? (
    value
  ) : value ? (
    <CheckCircleIcon aria-label="มี" className="mx-auto size-4 text-success-foreground" />
  ) : (
    <span className="text-muted-foreground" aria-label="ไม่มี">
      -
    </span>
  )

export default function PlanComparisonShortDemo() {
  return (
    <div className="w-full max-w-lg overflow-hidden rounded-lg bg-card ring-1 ring-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="h-14 w-2/5" />
            <TableHead className="text-center">
              ร้านเดียว<span className="block font-normal">฿590</span>
            </TableHead>
            <TableHead className="bg-accent text-center text-accent-foreground">
              หลายสาขา<span className="block font-normal">฿1,990</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {lines.map((line) => (
            <TableRow key={line.name}>
              <TableCell className="font-medium">{line.name}</TableCell>
              <TableCell className="text-center">{cell(line.shop)}</TableCell>
              <TableCell className="bg-accent/50 text-center">
                {cell(line.chain)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="grid grid-cols-2 gap-3 p-4">
        <Button variant="outline">ใช้ร้านเดียว</Button>
        <Button>ใช้หลายสาขา</Button>
      </div>
    </div>
  )
}
