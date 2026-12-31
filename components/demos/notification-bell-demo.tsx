"use client"

import { useState } from "react"

import { NotificationBell } from "@/components/beui/notification-bell"
import { Button } from "@/components/ui/button"

export default function NotificationBellDemo() {
  const [count, setCount] = useState(2)

  return (
    <div className="flex items-center gap-4">
      <NotificationBell count={count} onCountChange={setCount} />
      <Button variant="outline" size="sm" onClick={() => setCount(count + 1)}>
        Something new
      </Button>
    </div>
  )
}
