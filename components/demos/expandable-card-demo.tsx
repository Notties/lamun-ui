import { ExpandableCard } from "@/components/arc/expandable-card/expandable-card"

export default function ExpandableCardDemo() {
  return (
    <ExpandableCard
      title="Pro plan"
      description="Billed yearly, renews March 4"
      width={320}
      expandedWidth={480}
    >
      <ul className="flex flex-col gap-2 text-sm">
        <li>Unlimited projects</li>
        <li>Priority support</li>
        <li>Version history for a year</li>
      </ul>
    </ExpandableCard>
  )
}
