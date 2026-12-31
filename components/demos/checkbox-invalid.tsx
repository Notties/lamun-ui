"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldError, FieldLabel } from "@/components/ui/field"

export default function CheckboxInvalidDemo() {
  const [error, setError] = React.useState(true)

  return (
    <form
      className="flex w-full max-w-xs flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setError(!new FormData(event.currentTarget).get("contents"))
      }}
    >
      <Field orientation="horizontal" data-invalid={error}>
        <Checkbox
          id="checkbox-invalid-contents"
          name="contents"
          aria-invalid={error}
          onCheckedChange={() => setError(false)}
        />
        <FieldContent>
          <FieldLabel htmlFor="checkbox-invalid-contents">
            I&apos;ve checked what&apos;s in the box
          </FieldLabel>
          {error && <FieldError>Check the box before you sign for it.</FieldError>}
        </FieldContent>
      </Field>
      <Button type="submit" variant="outline" size="sm">
        Sign for it
      </Button>
    </form>
  )
}
