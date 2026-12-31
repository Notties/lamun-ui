import { PasswordStrength } from "@/components/arc/password-strength/password-strength"

export default function PasswordStrengthErrorDemo() {
  return (
    <div className="w-full max-w-xs">
      <PasswordStrength
        label="New password"
        autoComplete="new-password"
        defaultValue="Harbour-2026!"
        error="You used this one before. Pick another."
      />
    </div>
  )
}
