import { ExpandableCard } from "@/components/arc/expandable-card/expandable-card"

export default function ExpandableCardOpenDemo() {
  return (
    <ExpandableCard
      title="Order 1042"
      description="Arrives Friday"
      defaultExpanded
      width={300}
      expandedWidth={420}
    >
      <dl className="grid grid-cols-2 gap-2 text-sm">
        <dt className="text-muted-foreground">Items</dt>
        <dd>3</dd>
        <dt className="text-muted-foreground">Total</dt>
        <dd>฿1,284</dd>
      </dl>
    </ExpandableCard>
  )
}
