"use client"

import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"

const tasks = ["Count the drawer", "Print the daily report", "Lock the back door"]

export default function CheckboxTasksDemo() {
  const [done, setDone] = React.useState([tasks[0]])

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <p className="text-sm font-medium">Closing the shop</p>
      {tasks.map((task) => {
        const checked = done.includes(task)
        return (
          <Field key={task} orientation="horizontal">
            <Checkbox
              id={`checkbox-task-${task}`}
              checked={checked}
              onCheckedChange={() =>
                setDone(checked ? done.filter((name) => name !== task) : [...done, task])
              }
            />
            <FieldLabel
              htmlFor={`checkbox-task-${task}`}
              className={
                checked ? "font-normal text-muted-foreground line-through" : "font-normal"
              }
            >
              {task}
            </FieldLabel>
          </Field>
        )
      })}
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {done.length} of {tasks.length} done
      </p>
    </div>
  )
}
