"use client"

import * as React from "react"
import {
  CalendarIcon,
  FileTextIcon,
  LockIcon,
  UsersGroupRoundedIcon,
} from "@solar-icons/react/linear"

import { TreeView } from "@/components/arc/tree-view/tree-view"

export default function TreeViewIconsDemo() {
  const [chosen, setChosen] = React.useState("Nothing yet")

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <TreeView
        aria-label="Workspace"
        defaultExpandedIds={["team"]}
        onSelect={(node) => setChosen(node.label)}
        nodes={[
          {
            id: "team",
            label: "Team",
            icon: <UsersGroupRoundedIcon className="size-4" />,
            children: [
              {
                id: "plan",
                label: "Launch plan",
                icon: <FileTextIcon className="size-4" />,
              },
              { id: "dates", label: "Dates", icon: <CalendarIcon className="size-4" /> },
            ],
          },
          { id: "private", label: "Private", icon: <LockIcon className="size-4" /> },
        ]}
      />
      <p role="status" className="text-sm text-muted-foreground">
        Chosen: {chosen}
      </p>
    </div>
  )
}
