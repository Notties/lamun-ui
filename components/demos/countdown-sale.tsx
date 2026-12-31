"use client"

import * as React from "react"

import { Countdown } from "@/components/arc/countdown/countdown"
import { Badge } from "@/components/ui/badge"

const never = () => () => {}
const midnight = () => new Date().setHours(24, 0, 0, 0)

export default function CountdownSaleDemo() {
  // Midnight where the visitor is, so it's only known in their browser.
  const target = React.useSyncExternalStore(never, midnight, () => 0)

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-lg bg-card p-5 ring-1 ring-border">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-medium">กระดาษ A4 ยกลัง</p>
          <p className="text-sm text-muted-foreground">5 รีม ส่งฟรีทั่วประเทศ</p>
        </div>
        <Badge variant="destructive">ลด 20%</Badge>
      </div>
      <p className="text-2xl font-semibold tabular-nums">
        ฿500{" "}
        <span className="text-sm font-normal text-muted-foreground line-through">
          ฿625
        </span>
      </p>
      <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-sm">
        <span className="text-muted-foreground">หมดเวลาใน</span>
        <Countdown
          variant="compact"
          label="โปรหมดเวลาใน"
          target={target}
          units={["hours", "minutes", "seconds"]}
        />
      </div>
    </div>
  )
}
