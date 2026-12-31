"use client"

import * as React from "react"

import { ExpandableText } from "@/components/arc/expandable-text/expandable-text"
import { Button } from "@/components/ui/button"

const reviews = [
  {
    name: "Maya",
    text: "The paper is thick and doesn't jam. It came the next morning, and the driver carried all ten boxes up to the second floor without being asked. I've already told the office next door.",
  },
  {
    name: "นก",
    text: "ปากกาเขียนลื่นมาก หมึกแห้งเร็ว ไม่เลอะมือ สั่งมาแจกทั้งแผนกแล้วทุกคนชอบ เดือนหน้าจะสั่งเพิ่มอีกสองกล่อง และอยากให้มีสีเขียวกับสีม่วงด้วย จะได้แยกงานแต่ละโปรเจกต์ง่ายขึ้น",
  },
]

export default function ExpandableTextTogetherDemo() {
  const [open, setOpen] = React.useState<string[]>([])

  return (
    <div className="flex w-full max-w-md flex-col gap-5 text-sm">
      <Button
        size="sm"
        variant="outline"
        className="self-start"
        onClick={() =>
          setOpen(open.length === reviews.length ? [] : reviews.map(({ name }) => name))
        }
      >
        {open.length === reviews.length ? "Close all" : "Read all"}
      </Button>
      {reviews.map((review) => (
        <div key={review.name} className="space-y-1">
          <p className="font-medium">{review.name}</p>
          <ExpandableText
            lines={2}
            expanded={open.includes(review.name)}
            onExpandedChange={(next) =>
              setOpen(
                next
                  ? [...open, review.name]
                  : open.filter((name) => name !== review.name)
              )
            }
          >
            <p>{review.text}</p>
          </ExpandableText>
        </div>
      ))}
    </div>
  )
}
