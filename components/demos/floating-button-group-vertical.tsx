"use client"

import * as React from "react"
import { CursorIcon, PenIcon, RulerIcon, TextFormatIcon } from "@solar-icons/react/linear"

import { FloatingButtonGroup } from "@/components/arc/floating-button-group/floating-button-group"

const tools = [
  { id: "select", label: "Select", icon: <CursorIcon /> },
  { id: "draw", label: "Draw", icon: <PenIcon /> },
  { id: "text", label: "Text", icon: <TextFormatIcon /> },
  { id: "measure", label: "Measure", icon: <RulerIcon /> },
]

export default function FloatingButtonGroupVerticalDemo() {
  const [tool, setTool] = React.useState("select")

  return (
    <FloatingButtonGroup
      label="Tools"
      orientation="vertical"
      variant="floating"
      iconOnly
      onAction={setTool}
      items={tools.map((item) => ({ ...item, pressed: item.id === tool }))}
    />
  )
}
