"use client"

import * as React from "react"

import { ConfirmMorph } from "@/components/arc/confirm-morph/confirm-morph"
import { Button } from "@/components/ui/button"

const start = ["Old price list", "Stock count, August", "Photos of the shop"]

export default function ConfirmMorphListDemo() {
  const [files, setFiles] = React.useState(start)
  const [done, setDone] = React.useState<string[]>([])

  return (
    <ul className="w-full max-w-md divide-y rounded-lg bg-card ring-1 ring-border">
      {files.map((file) => (
        <li
          key={file}
          className="flex min-h-14 items-center justify-between gap-3 py-2 pr-2 pl-4 text-sm"
        >
          <span
            className={
              done.includes(file) ? "text-muted-foreground line-through" : undefined
            }
          >
            {file}
          </span>
          <ConfirmMorph
            label="Delete"
            prompt="Sure?"
            resultTimeout={3000}
            onConfirm={() => setDone([...done, file])}
            onUndo={() => setDone(done.filter((name) => name !== file))}
            onStateChange={(state) => {
              if (state === "idle" && done.includes(file))
                setFiles(files.filter((name) => name !== file))
            }}
          />
        </li>
      ))}
      {files.length === 0 && (
        <li className="flex h-14 items-center justify-center text-sm">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setFiles(start)
              setDone([])
            }}
          >
            Bring them back
          </Button>
        </li>
      )}
    </ul>
  )
}
