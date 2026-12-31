"use client"

import * as React from "react"
import { CheckIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

const labels = { idle: "Save changes", saving: "Saving", saved: "Saved" }

export default function ButtonSavingDemo() {
  const [state, setState] = React.useState<keyof typeof labels>("idle")

  async function save() {
    setState("saving")
    // Your request goes here.
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setState("saved")
    setTimeout(() => setState("idle"), 1600)
  }

  return (
    <Button className="min-w-36" disabled={state === "saving"} onClick={save}>
      {state === "saving" && <Spinner data-icon="inline-start" />}
      {state === "saved" && <CheckIcon data-icon="inline-start" />}
      {labels[state]}
    </Button>
  )
}
