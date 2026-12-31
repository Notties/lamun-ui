import { Sparkline } from "@/components/arc/sparkline/sparkline"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const products = [
  { name: "กระดาษ A4", sold: "1,240", data: [30, 34, 31, 40, 44, 52] },
  { name: "ปากกาเจล", sold: "860", data: [42, 40, 43, 41, 42, 42] },
  { name: "แฟ้มห่วง", sold: "112", data: [28, 26, 22, 19, 12, 9] },
]

export default function SparklineTableDemo() {
  return (
    <div className="w-full max-w-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>สินค้า</TableHead>
            <TableHead>6 เดือน</TableHead>
            <TableHead className="text-right">ขายได้</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.name}>
              <TableCell className="font-medium">{product.name}</TableCell>
              <TableCell>
                <div className="w-24 [&_figcaption]:sr-only">
                  <Sparkline
                    label={product.name}
                    data={product.data}
                    width={96}
                    height={28}
                    area={false}
                    interactive={false}
                  />
                </div>
              </TableCell>
              <TableCell className="text-right tabular-nums">{product.sold}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
