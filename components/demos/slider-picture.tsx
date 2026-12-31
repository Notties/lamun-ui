"use client"

import * as React from "react"

import { Slider } from "@/components/arc/slider/slider"

export default function SliderPictureDemo() {
  const [light, setLight] = React.useState(100)
  const [color, setColor] = React.useState(100)

  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-center gap-6">
      <div
        role="img"
        aria-label="A sunset over hills"
        className="relative h-36 w-52 overflow-hidden rounded-lg bg-linear-to-b from-sky-300 via-orange-200 to-rose-300"
        style={{ filter: `brightness(${light}%) saturate(${color}%)` }}
      >
        <span className="absolute top-12 left-1/2 size-12 -translate-x-1/2 rounded-full bg-amber-300" />
        <span className="absolute -bottom-16 -left-8 h-32 w-48 rounded-full bg-emerald-600" />
        <span className="absolute -right-10 -bottom-20 h-36 w-48 rounded-full bg-emerald-700" />
      </div>
      <div className="flex w-44 flex-col gap-6">
        <Slider
          label="Light"
          min={50}
          max={150}
          value={light}
          onValueChange={setLight}
          format={(value) => `${value - 100}`}
        />
        <Slider
          label="Color"
          min={0}
          max={200}
          value={color}
          onValueChange={setColor}
          format={(value) => `${value - 100}`}
        />
      </div>
    </div>
  )
}
