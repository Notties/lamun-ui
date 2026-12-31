"use client"

import * as React from "react"

import { WaveText, type WaveTextHandle } from "@/components/arc/wave-text/wave-text"
import { Button } from "@/components/ui/button"

export default function WaveTextPlayedDemo() {
  const wave = React.useRef<WaveTextHandle>(null)

  return (
    <div className="flex flex-col items-center gap-5">
      <WaveText
        ref={wave}
        as="h3"
        text="Order complete"
        trigger="manual"
        variant="bounce"
        className="text-2xl font-semibold"
      />
      <Button size="sm" variant="outline" onClick={() => wave.current?.play()}>
        Play
      </Button>
    </div>
  )
}
