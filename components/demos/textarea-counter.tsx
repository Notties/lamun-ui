"use client"

import * as React from "react"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

const limit = 80

export default function TextareaCounterDemo() {
  const [text, setText] = React.useState("Dinner with the team at the river.")
  const over = text.length > limit

  return (
    <Field className="max-w-sm" data-invalid={over}>
      <FieldLabel htmlFor="textarea-bio">Short note</FieldLabel>
      <Textarea
        id="textarea-bio"
        value={text}
        aria-invalid={over}
        onChange={(event) => setText(event.target.value)}
      />
      <FieldDescription className="tabular-nums">
        {text.length} of {limit} characters
      </FieldDescription>
    </Field>
  )
}
