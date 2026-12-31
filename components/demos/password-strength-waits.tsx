"use client"

import * as React from "react"

import { PasswordStrength } from "@/components/arc/password-strength/password-strength"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function PasswordStrengthWaitsDemo() {
  const [password, setPassword] = React.useState("")
  const [level, setLevel] = React.useState(0)

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <PasswordStrength
        label="New password"
        autoComplete="new-password"
        value={password}
        onValueChange={(value, strength) => {
          setPassword(value)
          setLevel(strength.level)
        }}
      />
      <Button disabled={level < 3} onClick={() => toast.success("Password saved")}>
        {level < 3 ? "Make it a little stronger" : "Save password"}
      </Button>
    </div>
  )
}
