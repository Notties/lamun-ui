"use client"

import * as React from "react"

import {
  type ReorderableItem,
  ReorderableList,
} from "@/components/arc/reorderable-list/reorderable-list"
import { Button } from "@/components/ui/button"

export default function ReorderableListQueueDemo() {
  const [queue, setQueue] = React.useState<ReorderableItem[]>([
    { id: "q12", title: "คุณนก", detail: "ตัดผม 45 นาที" },
    { id: "q13", title: "คุณสมชาย", detail: "โกนหนวด 15 นาที" },
    { id: "q14", title: "Maya Chen", detail: "ทำสี 2 ชั่วโมง" },
    { id: "q15", title: "คุณต้น", detail: "ตัดผม 45 นาที" },
  ])

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex min-h-9 items-center justify-between gap-3">
        <p className="text-sm" role="status">
          {queue.length > 0 ? (
            <>
              คิวถัดไป <span className="font-medium">{queue[0].title}</span>
            </>
          ) : (
            "ไม่มีคิวรอแล้ว"
          )}
        </p>
        <Button
          size="sm"
          disabled={queue.length === 0}
          onClick={() => setQueue(queue.slice(1))}
        >
          เรียกคิว
        </Button>
      </div>
      <ReorderableList label="คิวลูกค้า" items={queue} onReorder={setQueue} />
    </div>
  )
}
