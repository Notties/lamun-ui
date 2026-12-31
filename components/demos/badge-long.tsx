import { Badge } from "@/components/ui/badge"

const tags = ["Needs a signature before it leaves the warehouse", "Fragile"]

export default function BadgeLongDemo() {
  return (
    <div className="flex max-w-xs flex-wrap gap-1.5">
      {tags.map((tag) => (
        <Badge key={tag} variant="orange" title={tag} className="max-w-44 justify-start">
          <span className="truncate">{tag}</span>
        </Badge>
      ))}
    </div>
  )
}
