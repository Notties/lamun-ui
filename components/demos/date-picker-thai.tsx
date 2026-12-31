"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"

export default function DatePickerThaiDemo() {
  const [start, setStart] = React.useState<Date | undefined>(new Date(2026, 9, 14))
  const [born, setBorn] = React.useState<Date>()

  return (
    <div className="grid w-full max-w-md gap-4 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="thai-start">วันเริ่มงาน</FieldLabel>
        <DatePicker id="thai-start" locale="th-TH" value={start} onValueChange={setStart} />
      </Field>
      <Field>
        <FieldLabel htmlFor="thai-born">วันเกิด</FieldLabel>
        <DatePicker
          id="thai-born"
          locale="th-TH"
          startWith="year"
          max={new Date(2026, 11, 31)}
          value={born}
          onValueChange={setBorn}
        />
      </Field>
    </div>
  )
}
