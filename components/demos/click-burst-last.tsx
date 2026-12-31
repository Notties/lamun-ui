"use client"

import { useState } from "react"

import { ClickBurst } from "@/components/beui/click-burst"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const steps = ["Add your logo", "Invite the team", "Send the first invoice"]

export default function ClickBurstLastDemo() {
  const [done, setDone] = useState([steps[0]])

  return (
    <ul className="flex flex-col gap-3">
      {steps.map((step) => {
        const checked = done.includes(step)
        // Only the tick that finishes the list, never one that's taken back.
        const last = !checked && done.length === steps.length - 1

        return (
          <li key={step} className="flex items-center gap-2.5">
            <ClickBurst enabled={last} origin="center" spread={40}>
              <Checkbox
                id={`burst-${step}`}
                checked={checked}
                onCheckedChange={(on) => setDone(on ? [...done, step] : done.filter((other) => other !== step))}
              />
            </ClickBurst>
            <Label htmlFor={`burst-${step}`}>{step}</Label>
          </li>
        )
      })}
    </ul>
  )
}
