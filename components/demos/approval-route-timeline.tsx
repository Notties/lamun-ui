import { ApprovalSign } from "@/components/ui/approval-route"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Milestone, MilestoneDescription, MilestoneTimeline, MilestoneTitle } from "@/components/ui/milestone-timeline"

export default function ApprovalRouteTimelineDemo() {
  return (
    <MilestoneTimeline aria-label="Approvals of PR-118" className="max-w-xs">
      <Milestone
        status="complete"
        time="Mon 09:12"
        icon={
          <Avatar>
            <AvatarFallback>L</AvatarFallback>
            <ApprovalSign state="approved" />
          </Avatar>
        }
      >
        <MilestoneTitle>Leo approved it</MilestoneTitle>
        <MilestoneDescription>“We’re down to one that works.”</MilestoneDescription>
      </Milestone>
      <Milestone
        status="current"
        time="Since Mon 09:12"
        icon={
          <Avatar>
            <AvatarFallback>S</AvatarFallback>
            <ApprovalSign state="asked" />
          </Avatar>
        }
      >
        <MilestoneTitle>Sara asked something</MilestoneTitle>
        <MilestoneDescription>“Is there a cheaper model?”</MilestoneDescription>
      </Milestone>
      <Milestone
        status="upcoming"
        icon={
          <Avatar className="opacity-45">
            <AvatarFallback>T</AvatarFallback>
          </Avatar>
        }
      >
        <MilestoneTitle>Then Tom</MilestoneTitle>
      </Milestone>
    </MilestoneTimeline>
  )
}
