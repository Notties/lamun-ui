import { AltArrowRightIcon } from "@solar-icons/react/linear"

import type { OverviewContent } from "@/components/theme/showcase/overview/cell"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ScrollArea } from "@/components/ui/scroll-area"

const releases = Array.from({ length: 16 }, (_, index) => `Version 2.${15 - index}`)

const toggleClassName =
  "-ml-2 w-fit [&[data-state=open]>svg]:rotate-90"

export const utilityCells: Record<string, OverviewContent> = {
  "scroll-area": {
    content: (
      <ScrollArea className="h-44 rounded-lg ring-1 ring-border">
        <div className="p-1">
          <p className="px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground">
            Releases
          </p>
          {releases.map((release) => (
            <div
              key={release}
              className="flex h-7 items-center justify-between rounded-(--radius-row) px-2 text-sm hover:bg-accent"
            >
              {release}
              <span className="text-xs text-muted-foreground">Notes</span>
            </div>
          ))}
        </div>
      </ScrollArea>
    ),
  },
  collapsible: {
    content: (
      <div className="flex flex-col gap-1">
        <Collapsible defaultOpen>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className={toggleClassName}>
              <AltArrowRightIcon
                data-icon="inline-start"
                className="size-3.5 text-icon transition-transform duration-(--acc-chevron) ease-(--acc-ease) motion-reduce:transition-none"
              />
              Notes from kickoff
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="mt-1 flex list-disc flex-col gap-1 pl-8 text-sm marker:text-faint-foreground">
              <li>Ship the theme page first.</li>
              <li>ตรวจการแสดงผลภาษาไทยทุกหน้า</li>
            </ul>
          </CollapsibleContent>
        </Collapsible>
        <Collapsible>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className={toggleClassName}>
              <AltArrowRightIcon
                data-icon="inline-start"
                className="size-3.5 text-icon transition-transform duration-(--acc-chevron) ease-(--acc-ease) motion-reduce:transition-none"
              />
              Open questions
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="mt-1 flex list-disc flex-col gap-1 pl-8 text-sm marker:text-faint-foreground">
              <li>Do we need a dark theme?</li>
            </ul>
          </CollapsibleContent>
        </Collapsible>
      </div>
    ),
  },
}
