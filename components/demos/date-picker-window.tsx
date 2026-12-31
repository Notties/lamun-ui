"use client"

import * as React from "react"

import { useToday } from "@/components/arc/calendar/calendar"
import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

export default function DatePickerWindowDemo() {
  const today = useToday()
  const [day, setDay] = React.useState<Date>()
  const last = today && new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30)

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="pick-up">Pick up on</FieldLabel>
      <DatePicker id="pick-up" min={today} max={last} value={day} onValueChange={setDay} />
      <FieldDescription>Up to 30 days ahead.</FieldDescription>
    </Field>
  )
}
