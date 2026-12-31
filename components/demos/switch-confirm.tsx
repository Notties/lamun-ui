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
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function SwitchConfirmDemo() {
  const [open, setOpen] = React.useState(true)
  const [asking, setAsking] = React.useState(false)

  return (
    <>
      <Field orientation="horizontal" className="max-w-xs">
        <FieldContent>
          <FieldLabel htmlFor="switch-confirm-shop">Online shop</FieldLabel>
          <FieldDescription>{open ? "Open for orders." : "Closed."}</FieldDescription>
        </FieldContent>
        <Switch
          id="switch-confirm-shop"
          checked={open}
          onCheckedChange={(next) => (next ? setOpen(true) : setAsking(true))}
        />
      </Field>
      <AlertDialog open={asking} onOpenChange={setAsking}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Close the online shop?</AlertDialogTitle>
            <AlertDialogDescription>
              Customers can&apos;t order until you open it again.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it open</AlertDialogCancel>
            <AlertDialogAction onClick={() => setOpen(false)}>
              Close the shop
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
