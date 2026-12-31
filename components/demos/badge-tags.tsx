import { Badge } from "@/components/ui/badge"

const tags = [
  { variant: "gray", label: "Backlog" },
  { variant: "brown", label: "Research" },
  { variant: "orange", label: "In review" },
  { variant: "yellow", label: "Blocked" },
  { variant: "green", label: "Done" },
  { variant: "blue", label: "In progress" },
  { variant: "purple", label: "Design" },
  { variant: "pink", label: "Marketing" },
  { variant: "red", label: "Urgent" },
] as const

export default function BadgeTagsDemo() {
  return (
    <div className="flex max-w-md flex-wrap items-center justify-center gap-1.5">
      {tags.map((tag) => (
        <Badge key={tag.variant} variant={tag.variant} className="text-xs">
          {tag.label}
        </Badge>
      ))}
    </div>
  )
}
