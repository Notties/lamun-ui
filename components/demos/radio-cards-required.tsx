"use client"

import * as React from "react"

import { RadioCards } from "@/components/arc/radio-cards/radio-cards"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function RadioCardsRequiredDemo() {
  const [reason, setReason] = React.useState<string | null>(null)
  const [missing, setMissing] = React.useState(false)

  return (
    <form
      className="flex w-full max-w-md flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setMissing(!reason)
        if (reason) toast.success("Thanks for telling us")
      }}
    >
      <RadioCards
        aria-label="Why are you returning it?"
        name="reason"
        required
        minColumnWidth={130}
        value={reason}
        onValueChange={(value) => {
          setReason(value)
          setMissing(false)
        }}
        options={[
          { value: "size", label: "Wrong size" },
          { value: "broken", label: "Broken" },
          { value: "other", label: "Other" },
        ]}
      />
      <div className="flex items-center gap-3">
        <Button type="submit" size="sm">
          Send
        </Button>
        {missing && (
          <p role="alert" className="text-sm text-destructive">
            Pick a reason first.
          </p>
        )}
      </div>
    </form>
  )
}
