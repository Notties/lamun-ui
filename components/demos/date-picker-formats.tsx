"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"

export default function DatePickerFormatsDemo() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 9, 14))

  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Field>
        <FieldLabel htmlFor="send-on">วันที่ส่ง</FieldLabel>
        <DatePicker
          id="send-on"
          locale="th-TH"
          format={{ weekday: "long", day: "numeric", month: "long", year: "numeric" }}
          value={day}
          onValueChange={setDay}
        />
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="closed-on">Closed on</FieldLabel>
        <DatePicker id="closed-on" disabled value={new Date(2026, 8, 30)} />
      </Field>
    </div>
  )
}
