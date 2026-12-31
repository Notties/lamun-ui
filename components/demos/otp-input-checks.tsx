"use client"

import * as React from "react"
import { CheckCircleIcon } from "@solar-icons/react/linear"

import { OtpInput } from "@/components/arc/otp-input/otp-input"
import { Spinner } from "@/components/ui/spinner"

export default function OtpInputChecksDemo() {
  const [code, setCode] = React.useState("")
  const [state, setState] = React.useState<"typing" | "checking" | "wrong" | "right">(
    "typing"
  )
  const change = (next: string) => {
    setCode(next)
    setState(next.length === 6 ? "checking" : "typing")
    if (next.length === 6)
      setTimeout(() => setState(next === "246810" ? "right" : "wrong"), 900)
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <OtpInput
        label="รหัสจาก SMS"
        description="ส่งไปที่ 081 234 5678"
        value={code}
        onChange={change}
        disabled={state === "checking" || state === "right"}
        error={state === "wrong" ? "รหัสไม่ตรง ลองดูอีกครั้ง" : undefined}
      />
      <p
        className="flex h-5 items-center gap-2 text-sm text-muted-foreground"
        role="status"
      >
        {state === "checking" && (
          <>
            <Spinner />
            กำลังตรวจ
          </>
        )}
        {state === "right" && (
          <>
            <CheckCircleIcon className="size-4 text-success-foreground" />
            เข้าสู่ระบบแล้ว
          </>
        )}
      </p>
    </div>
  )
}
