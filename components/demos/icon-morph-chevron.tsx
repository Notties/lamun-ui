"use client"

import * as React from "react"

import { ChevronIcon } from "@/components/arc/icon-morph/icon-morph"
import { Button } from "@/components/ui/button"

export default function IconMorphChevronDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="outline" aria-expanded={open} onClick={() => setOpen(!open)}>
        Menu
        <ChevronIcon state={open} size={16} />
      </Button>
      <Button variant="outline" aria-expanded={open} onClick={() => setOpen(!open)}>
        <ChevronIcon state={open} pointing="right" turn={90} size={16} />
        List
      </Button>
    </div>
  )
}
