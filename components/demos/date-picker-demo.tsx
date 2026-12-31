"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"

export default function DatePickerDemo() {
  const [start, setStart] = React.useState<Date | undefined>(new Date(2026, 9, 14))

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="start-date">Start date</FieldLabel>
      <DatePicker id="start-date" value={start} onValueChange={setStart} />
    </Field>
  )
}
