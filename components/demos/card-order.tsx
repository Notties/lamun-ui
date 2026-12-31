import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const lines = [
  { name: "Receipt printer, 80 mm", count: 2, price: 5900 },
  { name: "Paper roll, box of 50", count: 1, price: 1250 },
]
const baht = (value: number) =>
  `฿${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`

export default function CardOrderDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Order 1042</CardTitle>
        <CardAction>
          <Badge variant="warning">Waiting to be paid</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {lines.map((line) => (
          <div key={line.name} className="flex justify-between gap-4">
            <span>
              {line.name}
              <span className="block text-xs text-muted-foreground">
                {line.count} × {baht(line.price)}
              </span>
            </span>
            <span className="tabular-nums">{baht(line.count * line.price)}</span>
          </div>
        ))}
        <Separator />
        <div className="flex justify-between text-muted-foreground">
          <span>VAT 7%</span>
          <span className="tabular-nums">{baht(913.5)}</span>
        </div>
        <div className="flex justify-between text-base font-medium">
          <span>Total</span>
          <span className="tabular-nums">{baht(13963.5)}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Pay now</Button>
      </CardFooter>
    </Card>
  )
}
