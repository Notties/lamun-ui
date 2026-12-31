"use client"

import * as React from "react"

import { TextShimmer } from "@/components/arc/text-shimmer/text-shimmer"
import { Button } from "@/components/ui/button"

export default function TextShimmerDemo() {
  const [busy, setBusy] = React.useState(true)

  return (
    <div className="flex flex-col items-center gap-5">
      <TextShimmer active={busy}>
        {busy ? "Generating summary" : "Summary ready"}
      </TextShimmer>
      <Button variant="outline" size="sm" onClick={() => setBusy((value) => !value)}>
        {busy ? "Finish" : "Start again"}
      </Button>
    </div>
  )
}
