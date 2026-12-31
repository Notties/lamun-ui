"use client"

import * as React from "react"

import { PhoneInput } from "@/components/arc/phone-input/phone-input"
import { Button } from "@/components/ui/button"

export default function PhoneInputCodeDemo() {
  const [sent, setSent] = React.useState(false)
  const [ready, setReady] = React.useState(false)

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <p className="text-sm font-medium">Sign in with your phone</p>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <div className="min-w-0 sm:flex-1">
          <PhoneInput
            label="Phone number"
            hideLabel
            required
            validate={false}
            defaultCountry="TH"
            onValueChange={(_, details) => {
              setReady(details.valid)
              setSent(false)
            }}
          />
        </div>
        <Button disabled={!ready} onClick={() => setSent(true)}>
          {sent ? "Send again" : "Send code"}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {sent ? "Sent. It can take a minute." : "We'll text you 6 digits."}
      </p>
    </div>
  )
}
