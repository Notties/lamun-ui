"use client"

import * as React from "react"
import {
  DownloadMinimalisticIcon,
  EyeIcon,
  FileTextIcon,
  TrashBinTrashIcon,
} from "@solar-icons/react/linear"

import { ContextMenu } from "@/components/arc/context-menu/context-menu"

const files = [
  { name: "Price list.pdf", size: "240 KB" },
  { name: "Shop front.jpg", size: "1.8 MB" },
  { name: "Stock count.xlsx", size: "96 KB" },
]

export default function ContextMenuFilesDemo() {
  const [message, setMessage] = React.useState("Right-click a file")

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="divide-y rounded-lg bg-card ring-1 ring-border">
        {files.map(({ name, size }) => (
          <ContextMenu
            key={name}
            label={`Actions for ${name}`}
            items={[
              {
                id: "open",
                label: "Open",
                icon: <EyeIcon className="size-4" />,
                onSelect: () => setMessage(`Opened ${name}`),
              },
              {
                id: "download",
                label: "Download",
                icon: <DownloadMinimalisticIcon className="size-4" />,
                onSelect: () => setMessage(`Downloaded ${name}`),
              },
              {
                id: "delete",
                label: "Delete",
                icon: <TrashBinTrashIcon className="size-4" />,
                destructive: true,
                onSelect: () => setMessage(`Deleted ${name}`),
              },
            ]}
          >
            <div className="flex items-center gap-3 px-4 py-3 text-sm">
              <FileTextIcon className="size-4 text-icon" />
              <span className="flex-1">{name}</span>
              <span className="text-muted-foreground">{size}</span>
            </div>
          </ContextMenu>
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground" aria-live="polite">
        {message}
      </p>
    </div>
  )
}
