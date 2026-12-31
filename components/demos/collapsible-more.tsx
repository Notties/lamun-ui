"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export default function CollapsibleMoreDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="flex w-full max-w-xs flex-col gap-2 text-sm"
    >
      <div className="rounded-md bg-card px-3 py-2 ring-1 ring-border">Order placed</div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-md bg-card px-3 py-2 ring-1 ring-border">
          Packed in Bangkok
        </div>
        <div className="rounded-md bg-card px-3 py-2 ring-1 ring-border">
          Out for delivery
        </div>
      </CollapsibleContent>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm">
          {open ? "Show less" : "Show 2 more"}
        </Button>
      </CollapsibleTrigger>
    </Collapsible>
  )
}
