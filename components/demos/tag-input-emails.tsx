"use client"

import * as React from "react"

import { TagInput } from "@/components/arc/tag-input/tag-input"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function TagInputEmailsDemo() {
  const [people, setPeople] = React.useState(["maya@example.com", "leo@example.com"])
  const [wrong, setWrong] = React.useState("")

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <TagInput
        label="Invite"
        placeholder="name@company.com"
        value={people}
        description={
          wrong ? `“${wrong}” isn't an email address` : "Press Enter after each one"
        }
        onValueChange={(next) => {
          const bad = next.find((text) => !/^\S+@\S+\.\S+$/.test(text))
          setWrong(bad ?? "")
          setPeople(next.filter((text) => text !== bad))
        }}
      />
      <Button
        disabled={people.length === 0}
        onClick={() => toast.success(`${people.length} invites sent`)}
      >
        Invite {people.length}
      </Button>
    </div>
  )
}
