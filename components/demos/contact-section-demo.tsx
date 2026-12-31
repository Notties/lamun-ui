"use client"

import * as React from "react"

import {
  ContactSection,
  type ContactSectionVariant,
} from "@/components/arc/blocks/contact-section/contact-section"
import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

const offices = [
  { city: "Bangkok", timeZone: "Asia/Bangkok", address: ["Rama IV Road", "Bangkok 10500"] },
  { city: "Singapore", timeZone: "Asia/Singapore", address: ["Robinson Road", "Singapore 068899"] },
  { city: "London", timeZone: "Europe/London", address: ["Curtain Road", "London EC2A"] },
]

export default function ContactSectionDemo() {
  const [variant, setVariant] = React.useState<ContactSectionVariant>("form")

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <SegmentedControl
        label="Contact layout"
        options={[
          { value: "form", label: "Form" },
          { value: "channels", label: "Channels" },
          { value: "offices", label: "Offices" },
        ]}
        value={variant}
        onValueChange={(value) => setVariant(value as ContactSectionVariant)}
      />
      <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
        <ContactSection key={variant} variant={variant} offices={offices} />
      </div>
    </div>
  )
}
