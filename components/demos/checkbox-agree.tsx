"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"

export default function CheckboxAgreeDemo() {
  const [agreed, setAgreed] = React.useState(false)

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Field orientation="horizontal">
        <Checkbox
          id="checkbox-agree-terms"
          checked={agreed}
          onCheckedChange={(checked) => setAgreed(checked === true)}
        />
        <FieldLabel htmlFor="checkbox-agree-terms" className="font-normal">
          I&apos;ve read the terms and agree to them
        </FieldLabel>
      </Field>
      <Button disabled={!agreed}>Create account</Button>
    </div>
  )
}
