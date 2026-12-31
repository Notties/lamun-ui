"use client"

import * as React from "react"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const names = ["Paper roll", "Receipt printer with a spare power supply, 80 mm"]

export default function TooltipCutDemo() {
  function CutText({ text }: { text: string }) {
    const [open, setOpen] = React.useState(false)
    const ref = React.useRef<HTMLButtonElement>(null)
    const isCut = () =>
      ref.current !== null && ref.current.scrollWidth > ref.current.clientWidth

    return (
      <Tooltip open={open} onOpenChange={(next) => setOpen(next && isCut())}>
        <TooltipTrigger ref={ref} className="max-w-48 truncate rounded-sm text-left">
          {text}
        </TooltipTrigger>
        <TooltipContent>{text}</TooltipContent>
      </Tooltip>
    )
  }

  return (
    <TooltipProvider>
      <div className="flex flex-col items-start gap-2 text-sm">
        {names.map((name) => (
          <CutText key={name} text={name} />
        ))}
      </div>
    </TooltipProvider>
  )
}
