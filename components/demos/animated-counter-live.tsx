"use client"

import * as React from "react"

import { AnimatedCounter } from "@/components/arc/animated-counter/animated-counter"
import { Button } from "@/components/ui/button"

export default function AnimatedCounterLiveDemo() {
  const [orders, setOrders] = React.useState(1284)
  const [on, setOn] = React.useState(false)
  React.useEffect(() => {
    if (!on) return
    const timer = setInterval(() => setOrders((value) => value + 1 + (value % 3)), 1100)
    return () => clearInterval(timer)
  }, [on])

  return (
    <div className="flex flex-col items-center gap-5">
      <AnimatedCounter label="Orders today" value={orders} />
      <Button size="sm" variant="outline" onClick={() => setOn(!on)}>
        {on ? "Stop" : "Start"}
      </Button>
    </div>
  )
}
