import { PasswordField } from "@/components/arc/password-field/password-field"

export default function PasswordFieldThaiDemo() {
  return (
    <div className="w-full max-w-xs">
      <PasswordField
        label="รหัสผ่าน"
        autoComplete="current-password"
        defaultValue="ร้านดีมาก2569"
        description="ใช้รหัสเดียวกับแอปบนมือถือ"
        messages={{ showPassword: "ดูรหัสผ่าน", hidePassword: "ซ่อนรหัสผ่าน" }}
      />
    </div>
  )
}
