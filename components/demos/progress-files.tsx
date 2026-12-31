"use client"

import * as React from "react"

import { Progress } from "@/components/arc/progress/progress"
import { Button } from "@/components/ui/button"

const files = [
  { name: "menu-october.pdf", size: 100 },
  { name: "shop-front.jpg", size: 64 },
  { name: "price-list.xlsx", size: 28 },
]

export default function ProgressFilesDemo() {
  const [sent, setSent] = React.useState(files.map((file) => file.size))
  const busy = sent.some((value) => value < 100)
  React.useEffect(() => {
    if (!busy) return
    const timer = setInterval(
      () => setSent((all) => all.map((value, index) => Math.min(100, value + 2 + index))),
      400
    )
    return () => clearInterval(timer)
  }, [busy])

  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      {files.map((file, index) => (
        <Progress key={file.name} label={file.name} value={sent[index]} showValue />
      ))}
      <div className="flex gap-2">
        <Button size="sm" disabled={busy}>
          {busy ? "Sending" : "Done"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={busy}
          onClick={() => setSent([0, 0, 0])}
        >
          Again
        </Button>
      </div>
    </div>
  )
}
