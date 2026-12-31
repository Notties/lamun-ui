"use client"

import { PenIcon, PinIcon, TrashBinTrashIcon } from "@solar-icons/react/linear"

import {
  SwipeActions,
  SwipeActionsRow,
} from "@/components/arc/swipe-actions/swipe-actions"

export default function SwipeActionsSeveralDemo() {
  return (
    <div className="w-full max-w-md">
      <SwipeActions label="Tasks">
        <SwipeActionsRow
          label="Order new labels"
          fullSwipe={false}
          trailing={[
            {
              label: "Pin",
              icon: <PinIcon className="size-4.5" />,
              keepRow: true,
              onSelect: () => {},
            },
            {
              label: "Edit",
              icon: <PenIcon className="size-4.5" />,
              tone: "accent",
              keepRow: true,
              onSelect: () => {},
            },
            {
              label: "Delete",
              icon: <TrashBinTrashIcon className="size-4.5" />,
              tone: "danger",
              keepRow: true,
              onSelect: () => {},
            },
          ]}
        >
          <div className="px-4 py-3 text-sm">
            <p className="font-medium">Order new labels</p>
            <p className="text-muted-foreground">Swipe left for three actions</p>
          </div>
        </SwipeActionsRow>
      </SwipeActions>
    </div>
  )
}
