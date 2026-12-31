"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"

export default function DatePickerPrecisionDemo() {
  const [month, setMonth] = React.useState<Date | undefined>(new Date(2026, 9, 1))
  const [year, setYear] = React.useState<Date | undefined>(new Date(2026, 0, 1))

  return (
    <div className="grid w-full max-w-md gap-4 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="pay-month">Pay period</FieldLabel>
        <DatePicker id="pay-month" precision="month" value={month} onValueChange={setMonth} />
      </Field>
      <Field>
        <FieldLabel htmlFor="budget-year">Budget year</FieldLabel>
        <DatePicker id="budget-year" precision="year" value={year} onValueChange={setYear} />
      </Field>
    </div>
  )
}
