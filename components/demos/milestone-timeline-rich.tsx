import { AltArrowRightIcon, FlagIcon } from "@solar-icons/react/linear"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Milestone,
  MilestoneDescription,
  MilestoneTimeline,
  MilestoneTitle,
} from "@/components/ui/milestone-timeline"

export default function MilestoneTimelineRichDemo() {
  return (
    <MilestoneTimeline aria-label="Version 2.0" className="max-w-md">
      <Milestone
        time="3 Oct"
        dateTime="2026-10-03"
        icon={
          <Avatar size="sm">
            <AvatarFallback className="bg-tag-blue text-tag-blue-foreground">M</AvatarFallback>
          </Avatar>
        }
      >
        <MilestoneTitle>Maya left a note</MilestoneTitle>
        <Card className="mt-2 py-3">
          <CardContent className="px-3.5 text-sm">
            The new cart is ready to try. Prices still come from the old system.
          </CardContent>
        </Card>
      </Milestone>
      <Milestone time="9 Oct" dateTime="2026-10-09" icon={<FlagIcon />}>
        <div className="flex flex-wrap items-center gap-2">
          <MilestoneTitle>Version 2.0</MilestoneTitle>
          <Badge>New</Badge>
        </div>
        <MilestoneDescription>A faster cart, and QR payments.</MilestoneDescription>
        <Collapsible>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="mt-1 -ml-2 [&[data-state=open]>svg]:rotate-90"
            >
              <AltArrowRightIcon
                data-icon="inline-start"
                className="size-3.5 transition-transform duration-(--acc-chevron) ease-(--acc-ease) motion-reduce:transition-none"
              />
              What changed
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="mt-1 flex list-disc flex-col gap-1 pl-6 text-sm text-muted-foreground marker:text-faint-foreground">
              <li>The cart opens in half the time</li>
              <li>Pay with PromptPay QR</li>
              <li>Receipts by email</li>
            </ul>
          </CollapsibleContent>
        </Collapsible>
      </Milestone>
    </MilestoneTimeline>
  )
}
