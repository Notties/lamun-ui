"use client"

import * as React from "react"

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

function SavingSwitch({
  id,
  label,
  fails = false,
}: {
  id: string
  label: string
  fails?: boolean
}) {
  const [on, setOn] = React.useState(false)
  const [status, setStatus] = React.useState("")

  async function change(next: boolean) {
    setOn(next)
    setStatus("Saving…")
    // Your request goes here.
    await new Promise((resolve) => setTimeout(resolve, 900))
    if (fails) setOn(!next)
    setStatus(fails ? "Couldn't save. Try again." : "Saved")
  }

  return (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <FieldDescription aria-live="polite">{status || "Not changed"}</FieldDescription>
      </FieldContent>
      <Switch id={id} checked={on} onCheckedChange={change} />
    </Field>
  )
}

export default function SwitchSavingDemo() {
  return (
    <FieldGroup className="max-w-xs">
      <SavingSwitch id="switch-saving-receipts" label="Email receipts" />
      <SavingSwitch id="switch-saving-report" label="Weekly report" fails />
    </FieldGroup>
  )
}
