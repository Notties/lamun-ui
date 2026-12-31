"use client"

import * as React from "react"
import { UserPlusIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { IconTile } from "@/components/ui/icon-tile"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function DialogIconDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <UserPlusIcon data-icon="inline-start" />
          Invite someone
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form
          className="contents"
          onSubmit={(event) => {
            event.preventDefault()
            setOpen(false)
          }}
        >
          <DialogHeader>
            {/* Before the title. The header puts it beside both lines. */}
            <IconTile tone="blue" size="lg">
              <UserPlusIcon />
            </IconTile>
            <DialogTitle>Invite someone</DialogTitle>
            <DialogDescription>They get an email with a link to join.</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="dialog-icon-email">Email</FieldLabel>
              <Input id="dialog-icon-email" type="email" required placeholder="name@example.com" />
            </Field>
            <Field>
              <FieldLabel htmlFor="dialog-icon-role">Role</FieldLabel>
              <Select defaultValue="member">
                <SelectTrigger id="dialog-icon-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="ghost">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Send the invite</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
