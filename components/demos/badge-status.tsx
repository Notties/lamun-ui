import { Badge, BadgeDot } from "@/components/ui/badge"

export default function BadgeStatusDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>Beta</Badge>
      <Badge variant="info">New</Badge>
      <Badge variant="success">
        <BadgeDot />
        Live
      </Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="destructive">Failed</Badge>
      <Badge variant="outline">Draft</Badge>
      <Badge variant="solid">3</Badge>
    </div>
  )
}
