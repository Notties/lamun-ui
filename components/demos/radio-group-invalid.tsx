"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupInvalidDemo() {
  const [size, setSize] = React.useState("")
  const [tried, setTried] = React.useState(true)
  const error = tried && !size

  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">Paper size</FieldLegend>
      <RadioGroup value={size} onValueChange={setSize} aria-invalid={error}>
        {["58 mm", "80 mm"].map((width) => (
          <Field key={width} orientation="horizontal">
            <RadioGroupItem
              value={width}
              id={`radio-invalid-${width}`}
              aria-invalid={error}
            />
            <FieldLabel htmlFor={`radio-invalid-${width}`} className="font-normal">
              {width}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
      {error && <FieldError>Pick the roll that fits your printer.</FieldError>}
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => setTried(true)}
      >
        Order
      </Button>
    </FieldSet>
  )
}
