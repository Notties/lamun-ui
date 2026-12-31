"use client"

import { useState } from "react"

import { AddToCart } from "@/components/beui/add-to-cart"
import { Card, CardContent } from "@/components/ui/card"

const stock = 6

export default function AddToCartProductDemo() {
  const [quantity, setQuantity] = useState(2)

  return (
    <Card className="w-full max-w-xs">
      <CardContent className="flex flex-col gap-4">
        <div>
          <p className="text-sm font-medium">Drip coffee, 10 bags</p>
          <p className="text-xs text-muted-foreground">
            ฿{(180 * Math.max(quantity, 1)).toLocaleString("en-US")} · {stock - quantity} left
          </p>
        </div>
        {/* One width in both states, so the card stays still. */}
        <AddToCart quantity={quantity} onQuantityChange={setQuantity} max={stock} morphWidth={false} className="w-full" />
      </CardContent>
    </Card>
  )
}
