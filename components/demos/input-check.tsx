"use client"

import * as React from "react"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const taken = ["acme", "sunrise"]

export default function InputCheckDemo() {
  const [name, setName] = React.useState("northwind")
  const [checked, setChecked] = React.useState(name)

  React.useEffect(() => {
    // Your request goes here.
    const timer = setTimeout(() => setChecked(name), 600)
    return () => clearTimeout(timer)
  }, [name])

  const isTaken = checked === name && taken.includes(name)
  const hint =
    checked !== name
      ? "Checking…"
      : name
        ? `${name} is free.`
        : "Letters, numbers and dashes."

  return (
    <Field className="max-w-xs" data-invalid={isTaken}>
      <FieldLabel htmlFor="input-check-name">Workspace name</FieldLabel>
      <Input
        id="input-check-name"
        autoComplete="off"
        value={name}
        onChange={(event) =>
          setName(event.target.value.toLowerCase().replace(/\s/g, "-"))
        }
        aria-invalid={isTaken}
      />
      {isTaken ? (
        <FieldError>
          {name} is taken. Try {name}-team.
        </FieldError>
      ) : (
        <FieldDescription aria-live="polite">{hint}</FieldDescription>
      )}
    </Field>
  )
}
