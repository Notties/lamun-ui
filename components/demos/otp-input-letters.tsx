"use client"

import * as React from "react"

import { OtpInput } from "@/components/arc/otp-input/otp-input"

export default function OtpInputLettersDemo() {
  const [code, setCode] = React.useState("")

  return (
    <OtpInput
      label="Room code"
      length={4}
      inputMode="text"
      value={code}
      onChange={setCode}
    />
  )
}
