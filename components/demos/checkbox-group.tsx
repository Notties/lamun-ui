"use client"

import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"

const scopes = ["Read pages", "Edit pages", "Invite guests"]

export default function CheckboxGroupDemo() {
  const [checked, setChecked] = React.useState(["Read pages"])
  const all = checked.length === scopes.length

  return (
    <div className="flex flex-col gap-3">
      <Field orientation="horizontal">
        <Checkbox
          id="checkbox-all"
          checked={all ? true : checked.length > 0 ? "indeterminate" : false}
          onCheckedChange={() => setChecked(all ? [] : scopes)}
        />
        <FieldLabel htmlFor="checkbox-all">All permissions</FieldLabel>
      </Field>
      <div className="flex flex-col gap-3 pl-6.5">
        {scopes.map((scope) => (
          <Field key={scope} orientation="horizontal">
            <Checkbox
              id={`checkbox-${scope}`}
              checked={checked.includes(scope)}
              onCheckedChange={(on) =>
                setChecked((list) =>
                  on ? [...list, scope] : list.filter((entry) => entry !== scope)
                )
              }
            />
            <FieldLabel htmlFor={`checkbox-${scope}`} className="font-normal">
              {scope}
            </FieldLabel>
          </Field>
        ))}
      </div>
    </div>
  )
}
