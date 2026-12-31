"use client"

import * as React from "react"

import { Field, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const reasons = ["Changed my mind", "Arrived too late", "Something else"]

export default function RadioGroupOtherDemo() {
  const [reason, setReason] = React.useState("Something else")

  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">Why are you returning it?</FieldLegend>
      <RadioGroup value={reason} onValueChange={setReason}>
        {reasons.map((name) => (
          <Field key={name} orientation="horizontal">
            <RadioGroupItem value={name} id={`radio-other-${name}`} />
            <FieldLabel htmlFor={`radio-other-${name}`} className="font-normal">
              {name}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
      {reason === "Something else" && (
        <Input placeholder="Tell us what happened" aria-label="What happened" />
      )}
    </FieldSet>
  )
}
