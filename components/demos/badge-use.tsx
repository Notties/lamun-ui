import { Badge, BadgeDot } from "@/components/ui/badge"

export default function BadgeUseDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <h3 className="flex items-center gap-2 text-base font-medium">
        Automations <Badge variant="info">New</Badge>
      </h3>
      <div className="flex items-center justify-between rounded-lg bg-card px-3 py-2.5 text-sm ring-1 ring-border">
        <span>Invoice 1042</span>
        <Badge variant="success">
          <BadgeDot />
          Paid
        </Badge>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-card px-3 py-2.5 text-sm ring-1 ring-border">
        <span>Invoice 1043</span>
        <Badge variant="destructive">Overdue</Badge>
      </div>
    </div>
  )
}
