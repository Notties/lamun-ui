"use client"

import * as React from "react"

import { PhoneInput } from "@/components/arc/phone-input/phone-input"
import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

export default function PhoneInputBranchDemo() {
  const [country, setCountry] = React.useState("TH")

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <SegmentedControl
        label="Branch"
        fullWidth
        value={country}
        onValueChange={setCountry}
        options={[
          { value: "TH", label: "Bangkok" },
          { value: "SG", label: "Singapore" },
          { value: "JP", label: "Osaka" },
        ]}
      />
      <PhoneInput
        label="Shop phone"
        country={country}
        onCountryChange={setCountry}
        preferredCountries={["TH", "SG", "JP"]}
      />
    </div>
  )
}
