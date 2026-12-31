"use client"

import * as React from "react"

import { Ridgeline } from "@/components/arc/ridgeline/ridgeline"
import { Button } from "@/components/ui/button"

const around = (center: number, spread: number) =>
  Array.from(
    { length: 70 },
    (_, index) => center + spread * (((index * 37) % 70) / 70 - 0.5) + ((index * 11) % 7)
  )
const branches = [
  { id: "ari", label: "Ari", values: around(22, 18) },
  { id: "siam", label: "Siam", values: around(31, 24) },
  { id: "silom", label: "Silom", values: around(44, 30) },
]

export default function RidgelinePickDemo() {
  const [active, setActive] = React.useState<string | null>("siam")

  return (
    <div className="flex w-full flex-col items-start gap-4">
      <div className="flex gap-1">
        {branches.map((branch) => (
          <Button
            key={branch.id}
            size="sm"
            variant={active === branch.id ? "secondary" : "ghost"}
            onClick={() => setActive(active === branch.id ? null : branch.id)}
          >
            {branch.label}
          </Button>
        ))}
      </div>
      <div className="w-full">
        <Ridgeline
          label="Waiting time by branch"
          unit="min"
          series={branches}
          active={active}
          onActiveChange={setActive}
          rowHeight={36}
        />
      </div>
    </div>
  )
}
