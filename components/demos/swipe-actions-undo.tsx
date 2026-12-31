"use client"

import * as React from "react"
import { CheckIcon } from "@solar-icons/react/linear"

import {
  SwipeActions,
  SwipeActionsRow,
} from "@/components/arc/swipe-actions/swipe-actions"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const start = ["Call the supplier", "Order new labels", "Count the drawer"]

export default function SwipeActionsUndoDemo() {
  const [tasks, setTasks] = React.useState(start)

  function finish(task: string) {
    setTasks((now) => now.filter((name) => name !== task))
    toast.undo(`Done: ${task}`, {
      undone: "It's back on the list",
      onUndo: () => setTasks((now) => start.filter((name) => name === task || now.includes(name))),
    })
  }

  return (
    <div className="w-full max-w-md">
      <SwipeActions label="Tasks for today">
        {tasks.map((task) => (
          <SwipeActionsRow
            key={task}
            label={task}
            trailing={[
              {
                label: "Done",
                icon: <CheckIcon className="size-4.5" />,
                tone: "accent",
                onSelect: () => finish(task),
              },
            ]}
          >
            <p className="px-4 py-3.5 text-sm">{task}</p>
          </SwipeActionsRow>
        ))}
      </SwipeActions>
      {tasks.length === 0 && (
        <div className="flex justify-center">
          <Button size="sm" variant="ghost" onClick={() => setTasks(start)}>
            Bring them back
          </Button>
        </div>
      )}
    </div>
  )
}
