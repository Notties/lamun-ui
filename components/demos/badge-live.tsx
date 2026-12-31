import { Badge, BadgeDot } from "@/components/ui/badge"

export default function BadgeLiveDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="success">
        <BadgeDot className="animate-pulse motion-reduce:animate-none" />
        Open now
      </Badge>
      <Badge variant="destructive">
        <BadgeDot className="animate-pulse motion-reduce:animate-none" />
        Live
      </Badge>
      <Badge>
        <BadgeDot />
        Closed
      </Badge>
    </div>
  )
}
