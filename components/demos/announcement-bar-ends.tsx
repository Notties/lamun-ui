"use client"

import * as React from "react"

import { AnnouncementBar } from "@/components/arc/announcement-bar/announcement-bar"
import { Button } from "@/components/ui/button"

export default function AnnouncementBarEndsDemo() {
  const [end, setEnd] = React.useState<number | null>(null)
  const [over, setOver] = React.useState(false)

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="w-full">
        <AnnouncementBar
          label="Flash sale"
          tone="inverted"
          dismissible={false}
          onCountdownEnd={() => {
            setEnd(null)
            setOver(true)
          }}
          messages={[
            end
              ? { id: "sale", message: "Flash sale ends in", countdown: { to: end } }
              : {
                  id: "after",
                  message: over
                    ? "The flash sale is over. See you next Friday."
                    : "A flash sale is about to start.",
                },
          ]}
        />
      </div>
      <Button
        size="sm"
        variant="outline"
        disabled={end !== null}
        onClick={() => {
          setOver(false)
          setEnd(Date.now() + 8000)
        }}
      >
        Start 8 seconds
      </Button>
    </div>
  )
}
