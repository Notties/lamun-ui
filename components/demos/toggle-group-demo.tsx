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

import { ToggleGroup, ToggleGroupItem } from "@/components/arc/toggle-group/toggle-group"

export default function ToggleGroupDemo() {
  const [marks, setMarks] = React.useState(["bold"])
  const [align, setAlign] = React.useState("left")

  return (
    <div className="flex flex-wrap gap-3">
      <ToggleGroup type="multiple" label="Text style" value={marks} onValueChange={setMarks}>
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
      <ToggleGroup label="Alignment" value={align} onValueChange={setAlign}>
        <ToggleGroupItem value="left" label="Align left">
          <TextAlignLeftIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="center" label="Align center">
          <TextAlignCenterIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="right" label="Align right">
          <TextAlignRightIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
