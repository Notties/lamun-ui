"use client"

import * as React from "react"

import { OtpInput } from "@/components/arc/otp-input/otp-input"

export default function OtpInputErrorDemo() {
  const [code, setCode] = React.useState("482910")

  return (
    <OtpInput
      label="Code from the email"
      value={code}
      onChange={setCode}
      error={
        code === "482910" ? "That code didn’t work. Check it and try again." : undefined
      }
    />
  )
}
