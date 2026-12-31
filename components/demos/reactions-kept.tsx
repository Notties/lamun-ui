"use client"

import * as React from "react"
import { ConfettiIcon, LikeIcon } from "@solar-icons/react/linear"

import { type Reaction, Reactions } from "@/components/arc/reactions/reactions"

const options = [
  { id: "like", label: "Like", icon: LikeIcon },
  { id: "party", label: "Celebrate", icon: ConfettiIcon },
]

export default function ReactionsKeptDemo() {
  const [value, setValue] = React.useState<Reaction[]>([
    { id: "party", count: 7, reacted: false },
  ])
  const [last, setLast] = React.useState("Nothing sent yet")

  return (
    <div className="flex flex-col items-center gap-3">
      <Reactions
        options={options}
        value={value}
        onValueChange={(next, change) => {
          setValue(next)
          setLast(`${change.reacted ? "Added" : "Removed"} “${change.id}”`)
        }}
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {last}
      </p>
    </div>
  )
}
