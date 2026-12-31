"use client"

import * as React from "react"

import { IconMorph } from "@/components/arc/icon-morph/icon-morph"
import { Button } from "@/components/ui/button"

export default function IconMorphSizesDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex items-center gap-6">
      <IconMorph name="bell" state={open} size={16} strokeWidth={2} />
      <IconMorph name="bell" state={open} size={24} />
      <IconMorph name="bell" state={open} size={36} strokeWidth={1.25} />
      <Button size="sm" variant="outline" onClick={() => setOpen(!open)}>
        Change
      </Button>
    </div>
  )
}
