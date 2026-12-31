"use client"

import * as React from "react"

import { CardStack } from "@/components/arc/card-stack/card-stack"

const requests = [
  { id: "r1", name: "Maya Chen", detail: "Leave, Oct 12 to 14" },
  { id: "r2", name: "Leo Park", detail: "New laptop, ฿42,000" },
  { id: "r3", name: "สมชาย ใจดี", detail: "ทำงานล่วงเวลา 3 ชั่วโมง" },
]

export default function CardStackReviewDemo() {
  const [approved, setApproved] = React.useState(0)

  return (
    <div className="flex flex-col items-center gap-4">
      <CardStack
        label="Requests"
        items={requests}
        getKey={(item) => item.id}
        getLabel={(item) => `${item.name}, ${item.detail}`}
        labels={{ left: "Decline", right: "Approve" }}
        onDecide={(_, decision) =>
          setApproved((count) => count + (decision === "right" ? 1 : 0))
        }
        onUndo={(_, decision) =>
          setApproved((count) => count - (decision === "right" ? 1 : 0))
        }
        onReset={() => setApproved(0)}
        renderCard={(item) => (
          <div className="flex h-full flex-col justify-end p-5">
            <h3 className="text-title font-heading">{item.name}</h3>
            <p className="text-sm text-muted-foreground">{item.detail}</p>
          </div>
        )}
      />
      <p role="status" className="text-sm text-muted-foreground">
        {approved} approved
      </p>
    </div>
  )
}
