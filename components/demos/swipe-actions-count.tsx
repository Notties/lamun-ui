"use client"

import * as React from "react"
import { AddIcon, MinusIcon } from "@solar-icons/react/linear"

import {
  SwipeActions,
  SwipeActionsRow,
} from "@/components/arc/swipe-actions/swipe-actions"

export default function SwipeActionsCountDemo() {
  const [count, setCount] = React.useState(12)

  return (
    <div className="w-full max-w-md">
      <SwipeActions label="Stock">
        <SwipeActionsRow
          label="Paper rolls"
          leading={[
            {
              label: "One more",
              icon: <AddIcon className="size-4.5" />,
              tone: "accent",
              keepRow: true,
              onSelect: () => setCount(count + 1),
            },
          ]}
          trailing={[
            {
              label: "One less",
              icon: <MinusIcon className="size-4.5" />,
              keepRow: true,
              onSelect: () => setCount(Math.max(0, count - 1)),
            },
          ]}
        >
          <div className="flex items-center justify-between px-4 py-3 text-sm">
            <span>
              <span className="block font-medium">Paper rolls</span>
              <span className="text-muted-foreground">Swipe either way</span>
            </span>
            <span className="text-lg tabular-nums">{count}</span>
          </div>
        </SwipeActionsRow>
      </SwipeActions>
    </div>
  )
}
