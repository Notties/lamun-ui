"use client"

import * as React from "react"

import { CopyButton } from "@/components/arc/copy-button/copy-button"

export default function CopyButtonAfterDemo() {
  const [copied, setCopied] = React.useState(false)

  return (
    <div className="flex flex-col items-center gap-3">
      <CopyButton value="482913" label="Copy the code" onCopied={() => setCopied(true)} />
      <p className="min-h-5 text-sm text-muted-foreground" aria-live="polite">
        {copied && "Now paste it in the app on your phone."}
      </p>
    </div>
  )
}
