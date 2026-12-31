import { InViewTitle } from "@/components/arc/in-view-title/in-view-title"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function InViewTitleAgainDemo() {
  return (
    <ScrollArea className="h-56 w-full max-w-md rounded-lg bg-card ring-1 ring-border">
      <div className="space-y-40 p-8">
        <InViewTitle as="h3" once={false} variant="word" text="Scroll down a little" />
        <InViewTitle as="h3" once={false} variant="wipe" text="Now scroll back up" />
        <InViewTitle as="h3" once={false} variant="tracking" text="And once more" />
      </div>
    </ScrollArea>
  )
}
