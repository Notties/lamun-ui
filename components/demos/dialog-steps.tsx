"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const steps = [
  { title: "Name your shop", field: "Shop name", value: "Rama 9 branch" },
  { title: "Where is it?", field: "Province", value: "Bangkok" },
  { title: "Who runs it?", field: "Email of the manager", value: "maya@example.com" },
]

export default function DialogStepsDemo() {
  const [open, setOpen] = React.useState(false)
  const [step, setStep] = React.useState(0)
  const { title, field, value } = steps[step]
  const last = step === steps.length - 1

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        setStep(0)
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline">Set up a shop</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Step {step + 1} of {steps.length}
          </DialogDescription>
        </DialogHeader>
        <Field key={field}>
          <FieldLabel htmlFor="dialog-steps-field">{field}</FieldLabel>
          <Input id="dialog-steps-field" autoFocus defaultValue={value} />
        </Field>
        <DialogFooter>
          {step > 0 && (
            <Button variant="ghost" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          )}
          <Button onClick={() => (last ? setOpen(false) : setStep(step + 1))}>
            {last ? "Open the shop" : "Next"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
