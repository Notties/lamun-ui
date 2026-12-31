"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const orders = ["Order 1042 was paid", "Order 1043 was paid", "Stock is low: paper rolls"]

export default function SonnerManyDemo() {
  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        onClick={() =>
          orders.forEach((text, index) => setTimeout(() => toast(text), index * 250))
        }
      >
        Show three
      </Button>
      <Button variant="ghost" onClick={() => toast.dismiss()}>
        Close all
      </Button>
    </div>
  )
}
