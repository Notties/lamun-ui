"use client"

import * as React from "react"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const group = (digits: string) =>
  digits.replace(/^(\d)(\d{4})(\d{5})(\d{2})(\d)$/, "$1-$2-$3-$4-$5")

export default function InputGroupedDemo() {
  const [digits, setDigits] = React.useState("0105563012345")
  const [typing, setTyping] = React.useState(false)

  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="input-grouped-tax">เลขประจำตัวผู้เสียภาษี</FieldLabel>
      <Input
        id="input-grouped-tax"
        inputMode="numeric"
        className="tabular-nums"
        value={typing ? digits : group(digits)}
        onChange={(event) =>
          setDigits(event.target.value.replace(/\D/g, "").slice(0, 13))
        }
        onFocus={() => setTyping(true)}
        onBlur={() => setTyping(false)}
      />
      <FieldDescription>{digits.length} จาก 13 หลัก</FieldDescription>
    </Field>
  )
}
