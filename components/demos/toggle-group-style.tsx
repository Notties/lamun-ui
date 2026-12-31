"use client"

import * as React from "react"
import {
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@solar-icons/react/linear"
import { cn } from "cn"

import { ToggleGroup, ToggleGroupItem } from "@/components/arc/toggle-group/toggle-group"
import { Separator } from "@/components/ui/separator"

export default function ToggleGroupStyleDemo() {
  const [marks, setMarks] = React.useState(["bold"])
  const [align, setAlign] = React.useState("center")

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <ToggleGroup
          type="multiple"
          size="sm"
          label="Style"
          value={marks}
          onValueChange={setMarks}
        >
          <ToggleGroupItem value="bold" label="Bold">
            <TextBoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" label="Italic">
            <TextItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" label="Underline">
            <TextUnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
        <Separator orientation="vertical" className="h-5" />
        <ToggleGroup size="sm" label="Align" value={align} onValueChange={setAlign}>
          <ToggleGroupItem value="left" label="Left">
            <TextAlignLeftIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" label="Center">
            <TextAlignCenterIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" label="Right">
            <TextAlignRightIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <p
        className={cn(
          "rounded-lg bg-card p-4 text-sm ring-1 ring-border",
          marks.includes("bold") && "font-semibold",
          marks.includes("italic") && "italic",
          marks.includes("underline") && "underline underline-offset-4",
          align === "center" && "text-center",
          align === "right" && "text-right"
        )}
      >
        Fresh bread every morning, until it runs out.
      </p>
    </div>
  )
}
