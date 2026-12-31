"use client"

import * as React from "react"

import { ScrubInput } from "@/components/arc/scrub-input/scrub-input"

export default function ScrubInputPanelDemo() {
  const [size, setSize] = React.useState(72)
  const [angle, setAngle] = React.useState(0)
  const [corner, setCorner] = React.useState(12)
  const [fade, setFade] = React.useState(100)

  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-center gap-6">
      <div className="flex size-40 items-center justify-center rounded-lg bg-muted">
        <div
          className="bg-primary"
          style={{
            width: size,
            height: size,
            borderRadius: corner,
            opacity: fade / 100,
            transform: `rotate(${angle}deg)`,
          }}
        />
      </div>
      <div className="grid w-60 grid-cols-2 gap-2">
        <ScrubInput
          size="sm"
          label="Size"
          value={size}
          onValueChange={setSize}
          min={16}
          max={112}
          resetValue={72}
          track={false}
        />
        <ScrubInput
          size="sm"
          label="Turn"
          value={angle}
          onValueChange={setAngle}
          min={0}
          max={360}
          wrap
          unit="°"
          resetValue={0}
          track={false}
        />
        <ScrubInput
          size="sm"
          label="Corner"
          value={corner}
          onValueChange={setCorner}
          min={0}
          max={56}
          resetValue={12}
          track={false}
        />
        <ScrubInput
          size="sm"
          label="Fade"
          value={fade}
          onValueChange={setFade}
          min={0}
          max={100}
          unit="%"
          resetValue={100}
          track={false}
        />
      </div>
    </div>
  )
}
