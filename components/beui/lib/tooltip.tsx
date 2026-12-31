"use client"

import type { ReactElement, ReactNode } from "react"

import {
  Tooltip as Root,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

/** This system's tooltip, with the props beUI's components give theirs. */
export function Tooltip({
  content,
  side,
  children,
}: {
  content: ReactNode
  side?: "top" | "right" | "bottom" | "left"
  children: ReactElement
}) {
  return (
    <TooltipProvider>
      <Root>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent side={side}>{content}</TooltipContent>
      </Root>
    </TooltipProvider>
  )
}
