"use client"

import * as React from "react"

import { PasswordStrength } from "@/components/arc/password-strength/password-strength"

const rules = [
  {
    id: "words",
    label: "Four words",
    test: (text: string) => text.trim().split(/\s+/).length >= 4,
    remaining: (text: string) =>
      Math.max(0, 4 - text.trim().split(/\s+/).filter(Boolean).length),
  },
  {
    id: "length",
    label: "20 letters or more",
    test: (text: string) => letters(text) >= 20,
  },
]
const letters = (text: string) => text.replace(/\s/g, "").length

export default function PasswordStrengthShownDemo() {
  const [revealed, setRevealed] = React.useState(true)

  return (
    <div className="w-full max-w-xs">
      <PasswordStrength
        label="Recovery phrase"
        autoComplete="off"
        defaultValue="mango river"
        rules={rules}
        shortLength={20}
        countCharacters={letters}
        revealed={revealed}
        onRevealedChange={setRevealed}
      />
    </div>
  )
}
