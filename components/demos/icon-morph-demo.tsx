"use client"

import * as React from "react"

import { IconMorph } from "@/components/arc/icon-morph/icon-morph"
import { Button } from "@/components/ui/button"

export default function IconMorphDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <Button
      variant="outline"
      size="icon-lg"
      aria-label="Menu"
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
    >
      <IconMorph name="menu" state={open} size={20} />
    </Button>
  )
}
