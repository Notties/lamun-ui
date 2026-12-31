"use client"

import * as React from "react"
import { ClipboardPasteIcon, Grid3x3Icon, RulerIcon } from "@solar-icons/react/linear"

import { ContextMenu } from "@/components/arc/context-menu/context-menu"

export default function ContextMenuChecksDemo() {
  const [view, setView] = React.useState({ grid: true, rulers: false })

  return (
    <ContextMenu
      label="Canvas options"
      items={[
        {
          id: "grid",
          label: "Show grid",
          icon: <Grid3x3Icon className="size-4" />,
          checked: view.grid,
          onSelect: () => setView((all) => ({ ...all, grid: !all.grid })),
        },
        {
          id: "rulers",
          label: "Show rulers",
          icon: <RulerIcon className="size-4" />,
          checked: view.rulers,
          onSelect: () => setView((all) => ({ ...all, rulers: !all.rulers })),
        },
        {
          id: "paste",
          label: "Paste",
          icon: <ClipboardPasteIcon className="size-4" />,
          disabled: true,
        },
      ]}
    >
      <div className="flex h-28 w-64 items-center justify-center rounded-lg border border-dashed border-input text-sm text-muted-foreground">
        Grid {view.grid ? "on" : "off"}, rulers {view.rulers ? "on" : "off"}
      </div>
    </ContextMenu>
  )
}
