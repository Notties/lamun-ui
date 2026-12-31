"use client"

import * as React from "react"

import { TextMorph } from "@/components/arc/text-morph/text-morph"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function TextMorphSavingDemo() {
  const [state, setState] = React.useState("Saved")
  React.useEffect(() => {
    if (state === "Saved") return
    const timer = setTimeout(
      () => setState(state === "Editing" ? "Saving" : "Saved"),
      900
    )
    return () => clearTimeout(timer)
  }, [state])

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center justify-between text-sm">
        <Label htmlFor="morph-note">Note for the driver</Label>
        <TextMorph className="text-xs text-muted-foreground">{state}</TextMorph>
      </div>
      <Textarea
        id="morph-note"
        placeholder="Write something and stop"
        className="min-h-20"
        onChange={() => setState("Editing")}
      />
    </div>
  )
}
