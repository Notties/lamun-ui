"use client"

import * as React from "react"

import { BottomSheet } from "@/components/arc/bottom-sheet/bottom-sheet"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useIsMobile } from "@/hooks/use-mobile"

const title = "Pick a time"
const text = "We deliver every two hours."
const times = ["10:00", "12:00", "14:00", "16:00"]

export default function DialogPhoneDemo() {
  const isMobile = useIsMobile()
  const [open, setOpen] = React.useState(false)
  const trigger = <Button variant="outline">Pick a time</Button>
  const choices = (
    <div className="grid grid-cols-2 gap-2">
      {times.map((time) => (
        <Button key={time} variant="outline" onClick={() => setOpen(false)}>
          {time}
        </Button>
      ))}
    </div>
  )

  return isMobile ? (
    <BottomSheet
      open={open}
      onOpenChange={setOpen}
      trigger={trigger}
      title={title}
      description={text}
    >
      {choices}
    </BottomSheet>
  ) : (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{text}</DialogDescription>
        </DialogHeader>
        {choices}
      </DialogContent>
    </Dialog>
  )
}
