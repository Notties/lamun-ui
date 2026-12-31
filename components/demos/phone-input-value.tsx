"use client"

import * as React from "react"

import { PhoneInput } from "@/components/arc/phone-input/phone-input"

export default function PhoneInputValueDemo() {
  const [phone, setPhone] = React.useState("+66812345678")
  const [note, setNote] = React.useState("Thailand, complete")

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <PhoneInput
        label="Phone"
        value={phone}
        defaultCountry="TH"
        preferredCountries={["TH", "SG", "JP"]}
        onValueChange={(value, details) => {
          setPhone(value)
          setNote(
            `${details.country.name}, ${details.valid ? "complete" : "not complete"}`
          )
        }}
      />
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="text-muted-foreground">Saved as</dt>
        <dd className="tabular-nums">{phone || "Nothing yet"}</dd>
        <dt className="text-muted-foreground">Details</dt>
        <dd>{note}</dd>
      </dl>
    </div>
  )
}
