"use client"

import * as React from "react"
import { TrashBinTrashIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const letters = ["Quarterly report", "Lunch on Friday", "Your order has shipped"]

export default function SonnerUndoDemo() {
  const [gone, setGone] = React.useState<string[]>([])
  const listRef = React.useRef<HTMLUListElement>(null)

  function remove(letter: string) {
    setGone((now) => [...now, letter])
    toast.undo("Email deleted", {
      description: letter,
      undone: "Email restored",
      // It was only hidden, so it comes back where it was.
      onUndo: () => setGone((now) => now.filter((name) => name !== letter)),
      // onDone: () => tell the server, now that nobody can change their mind.
    })
    // The button that was pressed is gone, so the keyboard goes on from the list.
    listRef.current?.focus()
  }

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <ul ref={listRef} tabIndex={-1} aria-label="Emails" className="w-full divide-y rounded-xl border bg-card outline-none empty:hidden">
        {letters
          .filter((letter) => !gone.includes(letter))
          .map((letter) => (
            <li key={letter} className="flex items-center gap-2 py-2 pr-2 pl-4 text-sm">
              <span className="min-w-0 flex-1">{letter}</span>
              <Button variant="ghost" size="icon-sm" aria-label={`Delete ${letter}`} onClick={() => remove(letter)}>
                <TrashBinTrashIcon />
              </Button>
            </li>
          ))}
      </ul>
      <Button variant="ghost" size="sm" disabled={gone.length === 0} onClick={() => setGone([])}>
        Start over
      </Button>
    </div>
  )
}
