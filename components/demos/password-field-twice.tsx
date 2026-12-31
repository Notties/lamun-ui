"use client"

import * as React from "react"

import { PasswordField } from "@/components/arc/password-field/password-field"
import { Button } from "@/components/ui/button"

export default function PasswordFieldTwiceDemo() {
  const [first, setFirst] = React.useState("kanom-krok-9")
  const [second, setSecond] = React.useState("kanom")
  const same = first !== "" && first === second

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <PasswordField
        label="New password"
        autoComplete="new-password"
        value={first}
        onChange={(event) => setFirst(event.target.value)}
      />
      <PasswordField
        label="Type it again"
        autoComplete="new-password"
        value={second}
        onChange={(event) => setSecond(event.target.value)}
        description={same ? "Both are the same" : "Not the same yet"}
      />
      <Button disabled={!same}>Change password</Button>
    </div>
  )
}
