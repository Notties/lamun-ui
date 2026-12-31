import { FileTextIcon } from "@solar-icons/react/linear"

import { ScrollArea } from "@/components/ui/scroll-area"

const pages = [
  "Product roadmap",
  "Meeting notes",
  "บันทึกประจำวัน",
  "Reading list",
  "Design reviews",
  "Hiring plan",
  "Q4 goals",
  "Release notes",
  "Customer interviews",
  "Brand guidelines",
  "Onboarding",
  "Retrospectives",
  "Travel",
  "Recipes",
]

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-64 w-60 rounded-lg bg-sidebar ring-1 ring-sidebar-border">
      <div className="p-1">
        <p className="px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground">
          All pages
        </p>
        {pages.map((page) => (
          <div
            key={page}
            className="flex h-7.5 items-center gap-2 rounded-(--radius-row) px-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <FileTextIcon className="size-5 text-icon" />
            <span className="truncate">{page}</span>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
