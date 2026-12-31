"use client"

import { useState } from "react"

import { DeleteButton } from "@/components/beui/delete-button"

const files = ["Quote-0142.pdf", "Quote-0143.pdf", "Floor plan.png"]

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export default function DeleteButtonRowsDemo() {
  const [left, setLeft] = useState(files)

  return (
    <ul className="w-full max-w-sm rounded-lg border bg-card px-4 text-sm">
      {left.map((file) => (
        <li key={file} className="flex h-14 items-center justify-between border-b last:border-0">
          {file}
          <DeleteButton
            labels={{ delete: `Delete ${file}` }}
            onDelete={async () => {
              await wait(800)
              // Deleted shows for a moment before the row goes.
              setTimeout(() => setLeft((now) => now.filter((other) => other !== file)), 1300)
            }}
          />
        </li>
      ))}
      {left.length === 0 && <li className="py-6 text-center text-muted-foreground">No files left</li>}
    </ul>
  )
}
