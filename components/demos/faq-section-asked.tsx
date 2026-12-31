"use client"

import * as React from "react"

import { FaqSection } from "@/components/arc/blocks/faq-section/faq-section"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const items = [
  {
    id: "print",
    category: "Printer",
    question: "Why is the label blank?",
    answer: "The paper is in upside down. The shiny side faces the print head.",
  },
  {
    id: "wifi",
    category: "Printer",
    question: "How do I connect it to Wi-Fi?",
    answer: "Hold the button for five seconds, then pick the network in the app.",
  },
  {
    id: "refund",
    category: "Orders",
    question: "When do I get my refund?",
    answer: "Three to five days after the parcel reaches us.",
  },
  {
    id: "address",
    category: "Orders",
    question: "Can I change the address?",
    answer: "Yes, until the parcel leaves. Open the order and choose Edit.",
  },
]

export default function FaqSectionAskedDemo() {
  const [query, setQuery] = React.useState("label")

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        {["label", "refund", "address"].map((word) => (
          <Button
            key={word}
            size="sm"
            variant={query === word ? "secondary" : "outline"}
            onClick={() => setQuery(word)}
          >
            {word}
          </Button>
        ))}
      </div>
      <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
        <FaqSection
          variant="search"
          title="How can we help?"
          items={items}
          query={query}
          onQueryChange={setQuery}
          onCategoryChange={(category) => toast(`Now in ${category}`)}
        />
      </div>
    </div>
  )
}
