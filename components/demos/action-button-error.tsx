"use client"

import * as React from "react"

import { ActionButton } from "@/components/arc/action-button/action-button"

export default function ActionButtonErrorDemo() {
  const [message, setMessage] = React.useState("")

  return (
    <div className="flex flex-col items-center gap-3">
      <ActionButton
        label="Save changes"
        onAction={() =>
          new Promise<void>((_, reject) =>
            setTimeout(() => reject(new Error("The connection dropped.")), 1000)
          )
        }
        onActionError={(error) =>
          setMessage(error instanceof Error ? error.message : "Something went wrong.")
        }
      />
      <p role="status" className="min-h-5 text-sm text-destructive">
        {message}
      </p>
    </div>
  )
}
