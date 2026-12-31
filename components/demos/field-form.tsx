"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

export default function FieldFormDemo() {
  const [email, setEmail] = React.useState("finance@")
  const [error, setError] = React.useState<string | null>(null)

  return (
    <form
      noValidate
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault()
        // A field that turns invalid shakes and fades its error in.
        setError(emailPattern.test(email) ? null : "Enter a valid email address.")
      }}
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="form-name">Name</FieldLabel>
          <Input id="form-name" defaultValue="Acme" />
          <FieldDescription>Shown in the sidebar and in emails.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="form-domain">Public domain</FieldLabel>
          <InputGroup>
            <InputGroupInput id="form-domain" defaultValue="acme" />
            <InputGroupAddon align="inline-end">
              <InputGroupText>.example.site</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </Field>
        <Field data-invalid={!!error}>
          <FieldLabel htmlFor="form-email">Billing email</FieldLabel>
          <Input
            id="form-email"
            type="email"
            value={email}
            aria-invalid={!!error}
            onChange={(event) => {
              setEmail(event.target.value)
              setError(null)
            }}
          />
          <FieldError>{error}</FieldError>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="form-guests" defaultChecked />
          <FieldLabel htmlFor="form-guests" className="font-normal">
            Allow members to invite guests
          </FieldLabel>
        </Field>
        <div className="flex gap-2">
          <Button type="submit">Update</Button>
          <Button type="button" variant="ghost">
            Cancel
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
