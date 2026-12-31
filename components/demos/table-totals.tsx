import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const lines = [
  { item: "Design", hours: 12, amount: 18000 },
  { item: "Development", hours: 30, amount: 54000 },
  { item: "Testing", hours: 8, amount: 9600 },
]
const baht = (value: number) => `฿${value.toLocaleString("en-US")}`

export default function TableTotalsDemo() {
  return (
    <Table>
      <TableCaption>Invoice 1042</TableCaption>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Item</TableHead>
          <TableHead className="text-right">Hours</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {lines.map((line) => (
          <TableRow key={line.item}>
            <TableCell>{line.item}</TableCell>
            <TableCell className="text-right tabular-nums">{line.hours}</TableCell>
            <TableCell className="text-right tabular-nums">{baht(line.amount)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell className="text-right tabular-nums">50</TableCell>
          <TableCell className="text-right tabular-nums">{baht(81600)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
