"use client"

import * as React from "react"
import { CalendarIcon, ListIcon, WidgetIcon } from "@solar-icons/react/linear"

import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

export default function SegmentedControlIconsDemo() {
  const [view, setView] = React.useState("list")

  return (
    <SegmentedControl
      label="View"
      value={view}
      onValueChange={setView}
      options={[
        { value: "list", label: "List", accessory: <ListIcon className="size-4" /> },
        { value: "board", label: "Board", accessory: <WidgetIcon className="size-4" /> },
        {
          value: "calendar",
          label: "Calendar",
          accessory: <CalendarIcon className="size-4" />,
        },
      ]}
    />
  )
}
