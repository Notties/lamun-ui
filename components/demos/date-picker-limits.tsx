"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

export default function DatePickerLimitsDemo() {
  const [day, setDay] = React.useState<Date>()

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="delivery-date">Delivery date</FieldLabel>
      <DatePicker
        id="delivery-date"
        min={new Date(2026, 9, 5)}
        today={new Date(2026, 9, 1)}
        unavailable={(date) => date.getDay() === 0 || date.getDay() === 6}
        value={day}
        onValueChange={setDay}
      />
      <FieldDescription>We deliver Monday to Friday.</FieldDescription>
    </Field>
  )
}
