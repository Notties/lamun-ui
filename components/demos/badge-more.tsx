import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const tags = ["Design", "Hardware", "Payments", "Retail", "Training"]

export default function BadgeMoreDemo() {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {tags.slice(0, 2).map((tag) => (
        <Badge key={tag} variant="gray">
          {tag}
        </Badge>
      ))}
      <Popover>
        <PopoverTrigger aria-label={`${tags.length - 2} more tags`}>
          <Badge variant="outline">+{tags.length - 2}</Badge>
        </PopoverTrigger>
        <PopoverContent className="w-auto flex-row flex-wrap gap-1.5 p-3">
          {tags.slice(2).map((tag) => (
            <Badge key={tag} variant="gray">
              {tag}
            </Badge>
          ))}
        </PopoverContent>
      </Popover>
    </div>
  )
}
