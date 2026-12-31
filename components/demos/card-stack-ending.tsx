"use client"

import * as React from "react"
import { CheckCircleIcon } from "@solar-icons/react/linear"

import { CardStack } from "@/components/arc/card-stack/card-stack"
import { Button } from "@/components/ui/button"

const drafts = [
  { id: "d1", name: "Songkran sale", detail: "Banner and 3 posts" },
  { id: "d2", name: "New opening hours", detail: "One post" },
]

export default function CardStackEndingDemo() {
  const [kept, setKept] = React.useState(0)

  return (
    <CardStack
      label="Drafts to check"
      items={drafts}
      getKey={(draft) => draft.id}
      getLabel={(draft) => draft.name}
      labels={{ left: "Later", right: "Publish" }}
      outcomes={{ left: "saved for later", right: "published" }}
      onDecide={(_, decision) =>
        setKept((count) => count + (decision === "right" ? 1 : 0))
      }
      onUndo={(_, decision) => setKept((count) => count - (decision === "right" ? 1 : 0))}
      onReset={() => setKept(0)}
      renderCard={(draft) => (
        <div className="flex h-full flex-col justify-end p-5">
          <h3 className="text-title font-heading">{draft.name}</h3>
          <p className="text-sm text-muted-foreground">{draft.detail}</p>
        </div>
      )}
      renderEmpty={(reset) => (
        <div className="flex flex-col items-center gap-3 text-center">
          <CheckCircleIcon className="size-8 text-success-foreground" />
          <p className="text-sm font-medium">
            {kept} of {drafts.length} published
          </p>
          <Button size="sm" variant="outline" onClick={reset}>
            Go again
          </Button>
        </div>
      )}
    />
  )
}
