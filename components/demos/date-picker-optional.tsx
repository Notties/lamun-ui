"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"

export default function DatePickerOptionalDemo() {
  const [end, setEnd] = React.useState<Date | undefined>(new Date(2026, 9, 30))

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="ends-on">Ends on</FieldLabel>
      <DatePicker id="ends-on" placeholder="No end date" value={end} onValueChange={setEnd} />
    </Field>
  )
}
