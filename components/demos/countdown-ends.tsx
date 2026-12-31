"use client"

import * as React from "react"

import { Countdown } from "@/components/arc/countdown/countdown"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function CountdownEndsDemo() {
  const [target, setTarget] = React.useState<number | null>(null)

  return (
    <div className="flex min-h-32 flex-col items-center justify-center gap-5">
      {target ? (
        <Countdown
          target={target}
          units={["minutes", "seconds"]}
          label="Code expires in"
          completeLabel="Code expired"
          onComplete={() => toast("The code has expired")}
        />
      ) : (
        <p className="text-sm text-muted-foreground">We sent 6 digits to your phone.</p>
      )}
      <Button size="sm" variant="outline" onClick={() => setTarget(Date.now() + 10000)}>
        {target ? "Send again" : "Start 10 seconds"}
      </Button>
    </div>
  )
}
