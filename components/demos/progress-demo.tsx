"use client"

import * as React from "react"

import { Progress } from "@/components/arc/progress/progress"
import { Button } from "@/components/ui/button"

export default function ProgressDemo() {
  const [sent, setSent] = React.useState(40)

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-5">
      <Progress label="Uploading report.pdf" value={sent} max={100} showValue />
      <Button
        variant="outline"
        size="sm"
        onClick={() => setSent((value) => (value >= 100 ? 0 : value + 20))}
      >
        {sent >= 100 ? "Start over" : "Send more"}
      </Button>
    </div>
  )
}
