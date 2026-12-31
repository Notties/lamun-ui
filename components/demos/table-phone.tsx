import { Badge } from "@/components/ui/badge"

const orders = [
  {
    id: "1042",
    customer: "Northwind",
    total: "฿13,963",
    status: "Waiting",
    variant: "warning",
  },
  {
    id: "1041",
    customer: "Sunrise Cafe",
    total: "฿2,450",
    status: "Paid",
    variant: "success",
  },
  {
    id: "1040",
    customer: "Baan Suan",
    total: "฿780",
    status: "Paid",
    variant: "success",
  },
] as const

export default function TablePhoneDemo() {
  return (
    <ul className="w-full max-w-72 divide-y rounded-xl ring-1 ring-border">
      {orders.map((order) => (
        <li
          key={order.id}
          className="flex items-center justify-between gap-3 p-3 text-sm"
        >
          <span className="min-w-0">
            <span className="block truncate font-medium">{order.customer}</span>
            <span className="text-xs text-muted-foreground">Order {order.id}</span>
          </span>
          <span className="flex shrink-0 flex-col items-end gap-1">
            <span className="tabular-nums">{order.total}</span>
            <Badge variant={order.variant}>{order.status}</Badge>
          </span>
        </li>
      ))}
    </ul>
  )
}
