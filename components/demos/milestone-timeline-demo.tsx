import {
  Milestone,
  MilestoneDescription,
  MilestoneTimeline,
  MilestoneTitle,
} from "@/components/ui/milestone-timeline"

export default function MilestoneTimelineDemo() {
  return (
    <MilestoneTimeline aria-label="Launch plan" className="max-w-sm">
      <Milestone status="complete" time="4 Sep" dateTime="2026-09-04">
        <MilestoneTitle>Kickoff</MilestoneTitle>
        <MilestoneDescription>Goals and scope agreed with the team.</MilestoneDescription>
      </Milestone>
      <Milestone status="complete" time="22 Sep" dateTime="2026-09-22">
        <MilestoneTitle>Design review</MilestoneTitle>
        <MilestoneDescription>12 screens, two rounds of feedback.</MilestoneDescription>
      </Milestone>
      <Milestone status="current" progress={0.5} time="13 Oct" dateTime="2026-10-13">
        <MilestoneTitle>Beta</MilestoneTitle>
        <MilestoneDescription>40 of 80 shops have moved over.</MilestoneDescription>
      </Milestone>
      <Milestone status="upcoming" time="2 Nov" dateTime="2026-11-02">
        <MilestoneTitle>Launch</MilestoneTitle>
        <MilestoneDescription>Open to everyone.</MilestoneDescription>
      </Milestone>
    </MilestoneTimeline>
  )
}
