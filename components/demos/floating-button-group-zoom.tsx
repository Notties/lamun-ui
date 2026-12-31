"use client"

import * as React from "react"
import { AddIcon, MinusIcon } from "@solar-icons/react/linear"

import { FloatingButtonGroup } from "@/components/arc/floating-button-group/floating-button-group"

export default function FloatingButtonGroupZoomDemo() {
  const [zoom, setZoom] = React.useState(100)

  return (
    <FloatingButtonGroup
      label="Zoom"
      variant="floating"
      items={[
        {
          id: "out",
          label: "Zoom out",
          icon: <MinusIcon />,
          iconOnly: true,
          disabled: zoom <= 25,
          onSelect: () => setZoom(zoom - 25),
        },
        {
          id: "reset",
          label: `${zoom}%`,
          reserveLabels: ["25%", "100%", "200%"],
          onSelect: () => setZoom(100),
        },
        {
          id: "in",
          label: "Zoom in",
          icon: <AddIcon />,
          iconOnly: true,
          disabled: zoom >= 200,
          onSelect: () => setZoom(zoom + 25),
        },
      ]}
    />
  )
}
