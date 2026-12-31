import { Button } from "@/components/ui/button"
import {
  Milestone,
  MilestoneDescription,
  MilestoneTimeline,
  MilestoneTitle,
} from "@/components/ui/milestone-timeline"

export default function MilestoneTimelineFailedDemo() {
  return (
    <MilestoneTimeline aria-label="Refund 2041" className="max-w-sm">
      <Milestone status="complete" time="Mon 10:02">
        <MilestoneTitle>Refund approved</MilestoneTitle>
      </Milestone>
      <Milestone status="error" time="Mon 10:05">
        <MilestoneTitle>The bank turned it down</MilestoneTitle>
        <MilestoneDescription>The account number doesn&apos;t exist.</MilestoneDescription>
        <Button size="sm" variant="outline" className="mt-3">
          Fix the account number
        </Button>
      </Milestone>
      <Milestone status="upcoming">
        <MilestoneTitle>฿1,284 back in the account</MilestoneTitle>
      </Milestone>
    </MilestoneTimeline>
  )
}
