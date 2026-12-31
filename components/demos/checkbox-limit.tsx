"use client"

import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"

const toppings = ["Basil", "Mushroom", "Olives", "Onion", "Sweetcorn"]

export default function CheckboxLimitDemo() {
  const [picked, setPicked] = React.useState(["Basil", "Olives", "Onion"])
  const full = picked.length >= 3

  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">
        Toppings
        <span className="ml-2 font-normal text-muted-foreground">
          {picked.length} of 3
        </span>
      </FieldLegend>
      {toppings.map((topping) => {
        const checked = picked.includes(topping)
        return (
          <Field key={topping} orientation="horizontal" data-disabled={full && !checked}>
            <Checkbox
              id={`checkbox-limit-${topping}`}
              checked={checked}
              disabled={full && !checked}
              onCheckedChange={() =>
                setPicked(
                  checked
                    ? picked.filter((name) => name !== topping)
                    : [...picked, topping]
                )
              }
            />
            <FieldLabel htmlFor={`checkbox-limit-${topping}`} className="font-normal">
              {topping}
            </FieldLabel>
          </Field>
        )
      })}
    </FieldSet>
  )
}
