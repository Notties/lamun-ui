import { PasswordStrength } from "@/components/arc/password-strength/password-strength"

export default function PasswordStrengthDemo() {
  return (
    <div className="w-full max-w-xs">
      <PasswordStrength label="New password" name="new-password" autoComplete="new-password" />
    </div>
  )
}
