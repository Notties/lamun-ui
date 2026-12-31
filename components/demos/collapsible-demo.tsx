import { AltArrowRightIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const ideas = ["Offline mode on mobile", "Template gallery", "Weekly digest email"]

export default function CollapsibleDemo() {
  return (
    <Collapsible defaultOpen className="w-full max-w-sm">
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2 text-base font-medium [&[data-state=open]>svg]:rotate-90"
        >
          <AltArrowRightIcon
            data-icon="inline-start"
            className="size-3.5 text-icon transition-transform duration-(--acc-chevron) ease-(--acc-ease) motion-reduce:transition-none"
          />
          Project ideas
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="mt-1 flex list-disc flex-col gap-1 pl-10 text-base marker:text-faint-foreground">
          {ideas.map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}
