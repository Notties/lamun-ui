"use client"

import * as React from "react"

import {
  ColorPicker,
  type ColorSwatch,
} from "@/components/arc/color-picker/color-picker"

export default function ColorPickerDemo() {
  const [color, setColor] = React.useState("#0F67E0")
  const [swatches, setSwatches] = React.useState<ColorSwatch[]>([
    { id: "ink", color: "#171717" },
    { id: "blue", color: "#0F67E0" },
    { id: "orange", color: "#FF6D00" },
  ])

  return (
    <ColorPicker
      label="Accent"
      value={color}
      onValueChange={setColor}
      background="#FFFFFF"
      swatches={swatches}
      onSwatchesChange={setSwatches}
    />
  )
}
