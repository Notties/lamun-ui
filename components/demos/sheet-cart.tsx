"use client"

import * as React from "react"
import { AddIcon, CartIcon, MinusIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const start = [
  { name: "Receipt printer", price: 5900, count: 1 },
  { name: "Paper roll, box of 50", price: 1250, count: 2 },
  { name: "Cash drawer", price: 2100, count: 1 },
]
const baht = (value: number) => `฿${value.toLocaleString("en-US")}`

export default function SheetCartDemo() {
  const [items, setItems] = React.useState(start)
  const change = (index: number, by: number) =>
    setItems(
      items
        .with(index, { ...items[index], count: items[index].count + by })
        .filter(({ count }) => count > 0)
    )
  const count = items.reduce((sum, item) => sum + item.count, 0)

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          <CartIcon data-icon="inline-start" />
          Cart<Badge variant="solid">{count}</Badge>
        </Button>
      </SheetTrigger>
      <SheetContent className="gap-0 sm:max-w-sm">
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription className="sr-only">
            What you&apos;re about to order
          </SheetDescription>
        </SheetHeader>
        <ul className="flex-1 divide-y overflow-y-auto px-5 fade-edges">
          {items.map((item, index) => (
            <li
              key={item.name}
              className="flex items-center justify-between gap-3 py-3 text-sm"
            >
              <span>
                {item.name}
                <span className="block text-muted-foreground tabular-nums">
                  {baht(item.price * item.count)}
                </span>
              </span>
              <span className="flex items-center gap-2 tabular-nums">
                <Button
                  size="icon-xs"
                  variant="outline"
                  aria-label={`One less ${item.name}`}
                  onClick={() => change(index, -1)}
                >
                  <MinusIcon />
                </Button>
                {item.count}
                <Button
                  size="icon-xs"
                  variant="outline"
                  aria-label={`One more ${item.name}`}
                  onClick={() => change(index, 1)}
                >
                  <AddIcon />
                </Button>
              </span>
            </li>
          ))}
          {items.length === 0 && (
            <li className="py-10 text-center text-sm text-muted-foreground">
              Nothing here yet.
            </li>
          )}
        </ul>
        <SheetFooter className="gap-3 border-t">
          <p className="flex justify-between font-medium">
            <span>Total</span>
            <span className="tabular-nums">
              {baht(items.reduce((sum, item) => sum + item.price * item.count, 0))}
            </span>
          </p>
          <Button disabled={items.length === 0}>Check out</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
