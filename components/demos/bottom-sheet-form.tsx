"use client"

import * as React from "react"

import { BottomSheet } from "@/components/arc/bottom-sheet/bottom-sheet"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

export default function BottomSheetFormDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <BottomSheet
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>Add a note</Button>}
      title="Add a note"
      detents={[0.6]}
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          setOpen(false)
        }}
      >
        <Field>
          <FieldLabel htmlFor="bottom-sheet-note">Note</FieldLabel>
          <Textarea id="bottom-sheet-note" placeholder="What should the team know?" />
        </Field>
        <Button type="submit">Save</Button>
      </form>
    </BottomSheet>
  )
}
