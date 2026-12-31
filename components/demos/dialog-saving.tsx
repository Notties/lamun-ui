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
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"

export default function DialogSavingDemo() {
  const [open, setOpen] = React.useState(false)
  const [saving, setSaving] = React.useState(false)

  async function save(event: React.FormEvent) {
    event.preventDefault()
    setSaving(true)
    // Your request goes here.
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setSaving(false)
    setOpen(false)
    toast.success("Branch added")
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !saving && setOpen(next)}>
      <DialogTrigger asChild>
        <Button>Add a branch</Button>
      </DialogTrigger>
      <DialogContent>
        <form className="contents" onSubmit={save}>
          <DialogHeader>
            <DialogTitle>Add a branch</DialogTitle>
            <DialogDescription>You can fill in the rest later.</DialogDescription>
          </DialogHeader>
          <Field data-disabled={saving}>
            <FieldLabel htmlFor="dialog-saving-name">Name</FieldLabel>
            <Input
              id="dialog-saving-name"
              required
              defaultValue="Chiang Mai"
              disabled={saving}
            />
          </Field>
          <DialogFooter>
            <Button type="submit" className="min-w-24" disabled={saving}>
              {saving ? (
                <>
                  <Spinner data-icon="inline-start" />
                  Saving
                </>
              ) : (
                "Add"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
