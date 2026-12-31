import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const rows = Array.from({ length: 12 }, (_, index) => ({
  hour: `${String(index + 8).padStart(2, "0")}:00`,
  orders: [4, 9, 12, 21, 38, 33, 18, 14, 17, 26, 31, 11][index],
}))

export default function TableStickyDemo() {
  return (
    <div className="h-56 w-full max-w-sm overflow-hidden rounded-lg ring-1 ring-border *:data-[slot=table-container]:h-full *:data-[slot=table-container]:overflow-y-auto *:data-[slot=table-container]:[--fade-under:calc(var(--spacing)*9)]">
      <Table>
        <TableHeader className="sticky top-0 z-1 bg-card shadow-[0_1px_0_var(--border)]">
          <TableRow className="border-0 hover:bg-transparent">
            <TableHead>Hour</TableHead>
            <TableHead className="text-right">Orders</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.hour}>
              <TableCell>{row.hour}</TableCell>
              <TableCell className="text-right tabular-nums">{row.orders}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
