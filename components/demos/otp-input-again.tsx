"use client"

import * as React from "react"

import { Countdown } from "@/components/arc/countdown/countdown"
import { OtpInput } from "@/components/arc/otp-input/otp-input"
import { Button } from "@/components/ui/button"

export default function OtpInputAgainDemo() {
  const [code, setCode] = React.useState("")
  const [target, setTarget] = React.useState<number | null>(null)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-5 rounded-lg bg-card p-6 ring-1 ring-border">
      <OtpInput
        label="Enter the code"
        description="It's in your email"
        value={code}
        onChange={setCode}
      />
      <div className="flex h-9 items-center text-sm text-muted-foreground">
        {target ? (
          <span className="flex items-center gap-2">
            New code in{" "}
            <Countdown
              key={target}
              variant="compact"
              label="New code in"
              target={target}
              units={["seconds"]}
              onComplete={() => setTarget(null)}
            />
          </span>
        ) : (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setCode("")
              setTarget(Date.now() + 15000)
            }}
          >
            Send a new code
          </Button>
        )}
      </div>
    </div>
  )
}
