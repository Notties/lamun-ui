import { FaqSection } from "@/components/arc/blocks/faq-section/faq-section"

export default function FaqSectionContactDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <FaqSection
        title="Before you order"
        description="Shipping and returns."
        multiple
        contact={{
          label: "Still have a question?",
          description: "We reply within a day.",
          action: "Write to us",
          href: "#faq-section",
        }}
        items={[
          { question: "Do you ship abroad?", answer: "Yes, to 24 countries." },
          { question: "Can I return an item?", answer: "Within 30 days, unused." },
        ]}
      />
    </div>
  )
}
