"use client"

import * as React from "react"

import { PhoneInput } from "@/components/arc/phone-input/phone-input"

export default function PhoneInputDemo() {
  const [phone, setPhone] = React.useState("")

  return (
    <div className="w-full max-w-xs">
      <PhoneInput
        label="Phone number"
        name="phone"
        value={phone}
        onValueChange={(value) => setPhone(value)}
        defaultCountry="TH"
        preferredCountries={["TH", "SG", "US"]}
        description="We only text about your order."
      />
    </div>
  )
}
