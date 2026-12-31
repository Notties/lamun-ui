"use client"

import * as React from "react"

import { ColorPicker } from "@/components/arc/color-picker/color-picker"

export default function ColorPickerPreviewDemo() {
  const [color, setColor] = React.useState("#B4431F")

  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <ColorPicker label="Tag" value={color} onValueChange={setColor} />
      <div className="flex w-40 flex-col items-start gap-2 rounded-lg bg-card p-4 ring-1 ring-border">
        <p className="text-sm font-medium">Order 1042</p>
        <span
          className="rounded-full px-2.5 py-0.5 text-xs font-medium"
          style={{ color, backgroundColor: `color-mix(in srgb, ${color} 14%, white)` }}
        >
          Fragile
        </span>
      </div>
    </div>
  )
}
