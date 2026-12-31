"use client"

import { PasswordStrength } from "@/components/arc/password-strength/password-strength"

const rules = [
  {
    id: "length",
    label: "อย่างน้อย 10 ตัว",
    test: (password: string) => password.length >= 10,
    remaining: (password: string) => Math.max(0, 10 - password.length),
  },
  { id: "number", label: "มีตัวเลข", test: (password: string) => /\d/.test(password) },
  { id: "upper", label: "มีตัวพิมพ์ใหญ่", test: (password: string) => /[A-Z]/.test(password) },
]
const messages = {
  levels: { tooShort: "สั้นไป", weak: "เดาง่าย", fair: "พอใช้", good: "ดี", strong: "ดีมาก" },
  showPassword: "ดูรหัสผ่าน",
  meterLabel: "ความแข็งแรงของรหัสผ่าน",
  noPassword: "ยังไม่ได้ตั้ง",
  rulesLabel: "เงื่อนไข",
  ruleMet: " ครบแล้ว",
  ruleNotMet: " ยังไม่ครบ",
  remainingPrefix: "อีก",
  remainingSuffix: "ตัว",
}

export default function PasswordStrengthThaiDemo() {
  return (
    <div className="w-full max-w-xs">
      <PasswordStrength
        label="ตั้งรหัสผ่านใหม่"
        defaultValue="Kanom9"
        rules={rules}
        messages={messages}
        autoComplete="new-password"
      />
    </div>
  )
}
