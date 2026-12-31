"use client"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function InputReadonlyDemo() {
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="input-readonly-id">Customer ID</FieldLabel>
      <Input
        id="input-readonly-id"
        readOnly
        defaultValue="CUS-20418"
        className="bg-muted"
        onFocus={(event) => event.target.select()}
      />
      <FieldDescription>Set when the customer was added.</FieldDescription>
    </Field>
  )
}
