import { UsageMeter } from "@/components/arc/usage-meter/usage-meter"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function UsageMeterPlanDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-7 rounded-lg bg-card p-5 ring-1 ring-border">
      <div className="flex items-center justify-between">
        <p className="font-medium">Starter plan</p>
        <Badge variant="secondary">Renews 1 Nov</Badge>
      </div>
      <UsageMeter
        label="Branches"
        limit={3}
        decimals={0}
        segments={[{ id: "open", label: "Open", value: 2 }]}
      />
      <UsageMeter
        label="Orders"
        limit={1000}
        decimals={0}
        segments={[
          { id: "shop", label: "Shop", value: 612 },
          { id: "web", label: "Website", value: 318 },
        ]}
      />
      <UsageMeter
        label="Messages"
        limit={500}
        decimals={0}
        segments={[
          { id: "sms", label: "SMS", value: 120 },
          { id: "email", label: "Email", value: 96 },
        ]}
      />
      <Button>Move to Team</Button>
    </div>
  )
}
