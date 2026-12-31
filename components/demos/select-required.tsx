"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SelectRequiredDemo() {
  const [error, setError] = React.useState(false)

  return (
    <form
      className="flex w-full max-w-xs flex-col gap-4"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        setError(!new FormData(event.currentTarget).get("bank"))
      }}
    >
      <Field data-invalid={error}>
        <FieldLabel htmlFor="select-required-bank">Bank</FieldLabel>
        <Select name="bank" required onValueChange={() => setError(false)}>
          <SelectTrigger id="select-required-bank" aria-invalid={error}>
            <SelectValue placeholder="Choose a bank" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="first">First Bank</SelectItem>
            <SelectItem value="river">River Bank</SelectItem>
            <SelectItem value="city">City Savings</SelectItem>
          </SelectContent>
        </Select>
        {error && <FieldError>Choose the bank to pay into.</FieldError>}
      </Field>
      <Button type="submit" className="self-start">
        Continue
      </Button>
    </form>
  )
}
