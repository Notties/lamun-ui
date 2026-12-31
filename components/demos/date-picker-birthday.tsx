"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"

export default function DatePickerBirthdayDemo() {
  const [born, setBorn] = React.useState<Date>()

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="birthday">Date of birth</FieldLabel>
      <DatePicker
        id="birthday"
        startWith="year"
        min={new Date(1926, 0, 1)}
        max={new Date(2026, 11, 31)}
        value={born}
        onValueChange={setBorn}
      />
    </Field>
  )
}
