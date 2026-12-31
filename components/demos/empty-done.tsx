"use client"

import * as React from "react"
import { CheckCircleIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyDoneDemo() {
  const [left, setLeft] = React.useState(0)

  return left > 0 ? (
    <div className="flex flex-col items-center gap-3 text-sm">
      <p>{left} messages are waiting</p>
      <Button size="sm" onClick={() => setLeft(left - 1)}>
        Answer one
      </Button>
    </div>
  ) : (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CheckCircleIcon />
        </EmptyMedia>
        <EmptyTitle>Every message is answered</EmptyTitle>
        <EmptyDescription>New ones show up here by themselves.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm" variant="ghost" onClick={() => setLeft(2)}>
          Bring two back
        </Button>
      </EmptyContent>
    </Empty>
  )
}
