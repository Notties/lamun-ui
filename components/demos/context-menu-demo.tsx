"use client"

import { CopyIcon, PenIcon, TrashBinTrashIcon } from "@solar-icons/react/linear"

import { ContextMenu } from "@/components/arc/context-menu/context-menu"

export default function ContextMenuDemo() {
  return (
    <ContextMenu
      label="Actions for roadmap.pdf"
      items={[
        { id: "copy", label: "Copy link", icon: <CopyIcon className="size-4" />, onSelect: () => {} },
        { id: "rename", label: "Rename", icon: <PenIcon className="size-4" />, onSelect: () => {} },
        {
          id: "delete",
          label: "Delete file",
          icon: <TrashBinTrashIcon className="size-4" />,
          destructive: true,
          onSelect: () => {},
        },
      ]}
    >
      <div className="flex h-28 w-64 items-center justify-center rounded-lg border border-dashed border-input text-sm text-muted-foreground">
        Right-click or long-press
      </div>
    </ContextMenu>
  )
}
