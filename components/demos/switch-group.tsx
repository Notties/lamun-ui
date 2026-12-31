"use client"

import * as React from "react"

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function SwitchGroupDemo() {
  const [on, setOn] = React.useState(true)

  return (
    <FieldGroup className="max-w-xs">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="switch-group-all">Notifications</FieldLabel>
          <FieldDescription>
            {on ? "You choose what for." : "All of them are off."}
          </FieldDescription>
        </FieldContent>
        <Switch id="switch-group-all" checked={on} onCheckedChange={setOn} />
      </Field>
      <div className="flex flex-col gap-4 border-l pl-4">
        {["New orders", "Low stock", "Messages"].map((name) => (
          <Field key={name} orientation="horizontal" data-disabled={!on}>
            <FieldLabel htmlFor={`switch-group-${name}`} className="font-normal">
              {name}
            </FieldLabel>
            <Switch
              id={`switch-group-${name}`}
              size="sm"
              defaultChecked={name !== "Messages"}
              disabled={!on}
            />
          </Field>
        ))}
      </div>
    </FieldGroup>
  )
}
