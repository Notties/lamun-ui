import { ExpandableCard } from "@/components/arc/expandable-card/expandable-card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function ExpandableCardSettingsDemo() {
  return (
    <ExpandableCard
      title="Notifications"
      description="Email and phone"
      width={320}
      expandedWidth={380}
    >
      <div className="flex flex-col gap-4">
        {["New orders", "Low stock", "Weekly report"].map((name, index) => (
          <Label key={name} className="flex items-center justify-between font-normal">
            {name}
            <Switch defaultChecked={index < 2} />
          </Label>
        ))}
      </div>
    </ExpandableCard>
  )
}
