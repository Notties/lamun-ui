"use client"

import * as React from "react"

import { AnnouncementBar } from "@/components/arc/announcement-bar/announcement-bar"
import { Button } from "@/components/ui/button"

export default function AnnouncementBarClosedDemo() {
  const [open, setOpen] = React.useState(true)

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="w-full">
        <AnnouncementBar
          label="Holiday hours"
          open={open}
          onOpenChange={setOpen}
          messages={[{ id: "holiday", message: "We're closed on 23 October." }]}
        />
      </div>
      <Button size="sm" variant="outline" disabled={open} onClick={() => setOpen(true)}>
        Show it again
      </Button>
    </div>
  )
}
