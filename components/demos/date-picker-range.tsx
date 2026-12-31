"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"

export default function DatePickerRangeDemo() {
  const [start, setStart] = React.useState<Date | undefined>(new Date(2026, 9, 14))
  const [end, setEnd] = React.useState<Date | undefined>(new Date(2026, 9, 16))

  return (
    <div className="grid w-full max-w-md gap-4 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="from">From</FieldLabel>
        <DatePicker
          id="from"
          required
          value={start}
          onValueChange={(date) => {
            setStart(date)
            if (date && end && end < date) setEnd(date)
          }}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="to">To</FieldLabel>
        <DatePicker id="to" required min={start} value={end} onValueChange={setEnd} />
      </Field>
    </div>
  )
}
