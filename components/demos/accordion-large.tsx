import { Accordion } from "@/components/arc/accordion/accordion"

export default function AccordionLargeDemo() {
  return (
    <div className="w-full max-w-lg">
      <Accordion
        size="lg"
        defaultOpen={-1}
        items={[
          {
            title: "How long does delivery take?",
            content: "Two to four working days in Thailand.",
          },
          {
            title: "Can I change my order?",
            content: "Yes, until it leaves the warehouse.",
          },
        ]}
      />
    </div>
  )
}
