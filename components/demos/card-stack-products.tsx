"use client"

import * as React from "react"
import { BoxIcon } from "@solar-icons/react/linear"
import { cn } from "cn"

import { CardStack } from "@/components/arc/card-stack/card-stack"

const products = [
  {
    id: "p1",
    name: "กระดาษ A4 80 แกรม",
    left: "เหลือ 3 รีม",
    color: "bg-tag-blue text-tag-blue-foreground",
  },
  {
    id: "p2",
    name: "ปากกาเจล 0.5",
    left: "เหลือ 12 ด้าม",
    color: "bg-tag-orange text-tag-orange-foreground",
  },
  {
    id: "p3",
    name: "แฟ้มห่วง 3 นิ้ว",
    left: "เหลือ 1 แฟ้ม",
    color: "bg-tag-green text-tag-green-foreground",
  },
]

export default function CardStackProductsDemo() {
  const [order, setOrder] = React.useState<string[]>([])

  return (
    <div className="flex flex-col items-center gap-5">
      <CardStack
        label="ของใกล้หมด"
        items={products}
        getKey={(item) => item.id}
        getLabel={(item) => item.name}
        labels={{ left: "ข้าม", right: "สั่งเพิ่ม" }}
        onDecide={(item, decision) => {
          if (decision === "right") setOrder((all) => [...all, item.name])
        }}
        onUndo={(item) => setOrder((all) => all.filter((name) => name !== item.name))}
        onReset={() => setOrder([])}
        renderCard={(item) => (
          <div className="flex h-full flex-col">
            <div className={cn("flex flex-1 items-center justify-center", item.color)}>
              <BoxIcon className="size-10" />
            </div>
            <div className="p-4">
              <h3 className="font-medium">{item.name}</h3>
              <p className="text-sm text-muted-foreground">{item.left}</p>
            </div>
          </div>
        )}
      />
      <p className="text-sm text-muted-foreground" role="status">
        {order.length === 0 ? "ยังไม่มีรายการสั่งซื้อ" : `สั่งเพิ่ม: ${order.join(", ")}`}
      </p>
    </div>
  )
}
