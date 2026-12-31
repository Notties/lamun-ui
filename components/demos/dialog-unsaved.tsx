"use client"

import * as React from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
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
import { Textarea } from "@/components/ui/textarea"

export default function DialogUnsavedDemo() {
  const [open, setOpen] = React.useState(false)
  const [text, setText] = React.useState("")
  const [asking, setAsking] = React.useState(false)

  function close() {
    setAsking(false)
    setOpen(false)
    setText("")
  }

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={(next) => (!next && text ? setAsking(true) : setOpen(next))}
      >
        <DialogTrigger asChild>
          <Button variant="outline">Write a note</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New note</DialogTitle>
            <DialogDescription>Type something, then press Esc.</DialogDescription>
          </DialogHeader>
          <Textarea
            aria-label="Note"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <DialogFooter>
            <Button onClick={close}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <AlertDialog open={asking} onOpenChange={setAsking}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Leave without saving?</AlertDialogTitle>
            <AlertDialogDescription>Your note will be lost.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep writing</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={close}>
              Leave
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
