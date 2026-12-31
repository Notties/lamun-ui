"use client"

import { PasswordStrength } from "@/components/arc/password-strength/password-strength"

const rules = [
  {
    id: "length",
    label: "At least 12 characters",
    test: (password: string) => password.length >= 12,
  },
  { id: "number", label: "One number", test: (password: string) => /\d/.test(password) },
]

export default function PasswordStrengthRulesDemo() {
  return (
    <div className="w-full max-w-xs">
      <PasswordStrength
        label="Admin password"
        rules={rules}
        defaultValue="harbour"
        autoComplete="new-password"
      />
    </div>
  )
}
