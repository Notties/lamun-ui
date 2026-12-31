"use client"

import * as React from "react"

import { InlineEdit } from "@/components/arc/inline-edit/inline-edit"

export default function InlineEditSavingDemo() {
  const [name, setName] = React.useState("harbour")

  return (
    <InlineEdit
      label="Address"
      value={name}
      validate={(next) =>
        /^[a-z-]+$/.test(next) ? null : "Use small letters and dashes"
      }
      onSave={(next) =>
        new Promise<void>((resolve) =>
          setTimeout(() => {
            setName(next)
            resolve()
          }, 900)
        )
      }
    />
  )
}
