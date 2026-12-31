"use client"

import * as React from "react"

import {
  FaqSection,
  type FaqSectionVariant,
} from "@/components/arc/blocks/faq-section/faq-section"
import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

const items = [
  { category: "Account", question: "How do I invite my team?", answer: "Open Settings, choose Members and add their email addresses." },
  { category: "Account", question: "Can I change my email address?", answer: "Yes, under Settings. We send a message to the new address to confirm it." },
  { category: "Billing", question: "Can I cancel at any time?", answer: "Yes. You keep access until the end of the period you paid for." },
  { category: "Billing", question: "Do you offer invoices?", answer: "Every payment has an invoice you can download as a PDF." },
  { category: "Data", question: "Can I export my data?", answer: "Yes, as CSV or JSON, on any plan." },
]

export default function FaqSectionDemo() {
  const [variant, setVariant] = React.useState<FaqSectionVariant>("accordion")

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <SegmentedControl
        label="FAQ layout"
        options={[
          { value: "accordion", label: "Accordion" },
          { value: "columns", label: "Columns" },
          { value: "search", label: "Search" },
        ]}
        value={variant}
        onValueChange={(value) => setVariant(value as FaqSectionVariant)}
      />
      <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
        <FaqSection
          key={variant}
          variant={variant}
          description="Your account, billing and data."
          items={items}
        />
      </div>
    </div>
  )
}
