import { PasswordField } from "@/components/arc/password-field/password-field"

export default function PasswordFieldDemo() {
  return (
    <div className="w-full max-w-xs">
      <PasswordField label="Password" name="password" autoComplete="current-password" />
    </div>
  )
}
