import { HoverCard, HoverCardProfile } from "@/components/arc/hover-card/hover-card"
import { Button } from "@/components/ui/button"

export default function HoverCardDemo() {
  return (
    <HoverCard
      content={
        <HoverCardProfile
          name="Maya Chen"
          role="Product designer, Payments"
          stats={[
            { label: "Projects", value: 12 },
            { label: "Reviews", value: 48 },
          ]}
        />
      }
    >
      <Button variant="link">@maya</Button>
    </HoverCard>
  )
}
