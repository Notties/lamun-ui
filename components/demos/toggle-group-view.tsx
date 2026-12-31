"use client"

import * as React from "react"
import { DocumentTextIcon, ListIcon, WidgetIcon } from "@solar-icons/react/linear"
import { cn } from "cn"

import { ToggleGroup, ToggleGroupItem } from "@/components/arc/toggle-group/toggle-group"

const files = ["Price list", "Contract", "Floor plan"]

export default function ToggleGroupViewDemo() {
  const [view, setView] = React.useState("tiles")

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Files</p>
        <ToggleGroup label="View" size="sm" value={view} onValueChange={setView}>
          <ToggleGroupItem value="rows" label="Rows">
            <ListIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="tiles" label="Tiles">
            <WidgetIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <ul
        className={cn(
          "grid min-h-32 content-start gap-2",
          view === "tiles" && "grid-cols-3"
        )}
      >
        {files.map((file) => (
          <li
            key={file}
            className={cn(
              "flex items-center gap-2 rounded-md bg-card p-3 text-sm ring-1 ring-border",
              view === "tiles" && "flex-col py-5 text-center text-xs"
            )}
          >
            <DocumentTextIcon
              className={
                view === "tiles"
                  ? "size-6 text-muted-foreground"
                  : "size-4 text-muted-foreground"
              }
            />
            {file}
          </li>
        ))}
      </ul>
    </div>
  )
}
