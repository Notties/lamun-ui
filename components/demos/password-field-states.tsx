import { PasswordField } from "@/components/arc/password-field/password-field"

export default function PasswordFieldStatesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <PasswordField
        label="API secret"
        description="Shown once. Keep it somewhere safe."
        defaultValue="s3cret-value"
        autoComplete="off"
      />
      <PasswordField
        label="Managed by your company"
        defaultValue="hidden"
        disabled
        autoComplete="off"
      />
    </div>
  )
}
