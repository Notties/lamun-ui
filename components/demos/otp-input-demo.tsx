"use client"

import * as React from "react"

import { OtpInput } from "@/components/arc/otp-input/otp-input"

export default function OtpInputDemo() {
  const [code, setCode] = React.useState("")

  return (
    <OtpInput
      label="Verification code"
      description="We sent a 6-digit code to your email."
      value={code}
      onChange={setCode}
    />
  )
}
