"use client"

import * as React from "react"

import { TextShimmer } from "@/components/arc/text-shimmer/text-shimmer"
import { Button } from "@/components/ui/button"

export default function TextShimmerAnswerDemo() {
  const [ready, setReady] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <p className="self-end rounded-2xl bg-primary px-4 py-2 text-sm text-primary-foreground">
        เดือนนี้ขายอะไรดีที่สุด
      </p>
      <div className="min-h-16 text-sm">
        {ready ? (
          <p>กระดาษ A4 ขายดีที่สุด 1,240 รีม มากกว่าเดือนก่อน 12% รองลงมาคือปากกาเจล 860 ด้าม</p>
        ) : (
          <TextShimmer as="p">กำลังดูยอดขายให้</TextShimmer>
        )}
      </div>
      <Button
        size="sm"
        variant="outline"
        className="self-start"
        onClick={() => setReady(!ready)}
      >
        {ready ? "ถามใหม่" : "ได้คำตอบแล้ว"}
      </Button>
    </div>
  )
}
