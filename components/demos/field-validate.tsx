"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldValidateDemo() {
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const clear = (name: string) => () => setErrors((all) => ({ ...all, [name]: "" }))

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const next: Record<string, string> = {}
    if (!data.get("company")) next.company = "Enter the company's name."
    if (!String(data.get("email")).includes("@"))
      next.email = "This needs an @, like name@company.com."
    setErrors(next)
    form.querySelector<HTMLInputElement>(`[name="${Object.keys(next)[0]}"]`)?.focus()
  }

  return (
    <form noValidate onSubmit={submit} className="w-full max-w-sm">
      <FieldGroup>
        <Field data-invalid={Boolean(errors.company)}>
          <FieldLabel htmlFor="field-validate-company">Company</FieldLabel>
          <Input
            id="field-validate-company"
            name="company"
            aria-invalid={Boolean(errors.company)}
            onChange={clear("company")}
          />
          {errors.company && <FieldError>{errors.company}</FieldError>}
        </Field>
        <Field data-invalid={Boolean(errors.email)}>
          <FieldLabel htmlFor="field-validate-email">Email</FieldLabel>
          <Input
            id="field-validate-email"
            name="email"
            type="email"
            defaultValue="somchai"
            aria-invalid={Boolean(errors.email)}
            onChange={clear("email")}
          />
          {errors.email && <FieldError>{errors.email}</FieldError>}
        </Field>
        <Button type="submit" className="self-start">
          Add customer
        </Button>
      </FieldGroup>
    </form>
  )
}
