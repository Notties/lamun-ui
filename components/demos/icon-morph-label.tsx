"use client"

import * as React from "react"

import { IconMorph } from "@/components/arc/icon-morph/icon-morph"
import { Button } from "@/components/ui/button"

export default function IconMorphLabelDemo() {
  const [playing, setPlaying] = React.useState(false)

  return (
    <Button className="w-28" onClick={() => setPlaying((value) => !value)}>
      <IconMorph name="play" state={playing} size={18} />
      {playing ? "Pause" : "Play"}
    </Button>
  )
}
