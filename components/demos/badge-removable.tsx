"use client"

import * as React from "react"
import { CloseIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function BadgeRemovableDemo() {
  const [branches, setBranches] = React.useState(["Bangkok", "Chiang Mai", "Phuket"])

  return (
    <div className="flex min-h-6 flex-wrap items-center gap-1.5">
      {branches.map((branch) => (
        <Badge key={branch} variant="blue">
          {branch}
          <button
            type="button"
            aria-label={`Remove ${branch}`}
            className="-mr-1 rounded-full p-0.5 hover:bg-current/10"
            onClick={() => setBranches(branches.filter((name) => name !== branch))}
          >
            <CloseIcon className="size-3" />
          </button>
        </Badge>
      ))}
      {branches.length === 0 && (
        <Button
          size="xs"
          variant="ghost"
          onClick={() => setBranches(["Bangkok", "Chiang Mai", "Phuket"])}
        >
          Put them back
        </Button>
      )}
    </div>
  )
}
