"use client"

import { useState } from "react"

import { PinButton } from "@/components/beui/pin-button"

const notes = ["Suppliers to call", "Stock count in March", "Office move"]

export default function PinButtonListDemo() {
  const [pinned, setPinned] = useState(["Stock count in March"])
  const order = [...notes].sort((a, b) => Number(pinned.includes(b)) - Number(pinned.includes(a)))

  return (
    <ul className="w-full max-w-sm rounded-lg border bg-card px-4 text-sm">
      {order.map((note) => (
        <li key={note} className="flex h-14 items-center justify-between border-b last:border-0">
          {note}
          <PinButton
            name={note}
            showLabel={false}
            pinned={pinned.includes(note)}
            onPinnedChange={(on) => setPinned(on ? [...pinned, note] : pinned.filter((other) => other !== note))}
          />
        </li>
      ))}
    </ul>
  )
}
