"use client"

import * as React from "react"

import { IconMorph } from "@/components/arc/icon-morph/icon-morph"
import { Button } from "@/components/ui/button"

export default function IconMorphLikeDemo() {
  const [liked, setLiked] = React.useState(false)

  return (
    <Button
      variant="ghost"
      aria-pressed={liked}
      aria-label="Like"
      onClick={() => setLiked(!liked)}
    >
      <IconMorph name="heart" state={liked} size={18} />
      <span className="tabular-nums">{liked ? 25 : 24}</span>
    </Button>
  )
}
