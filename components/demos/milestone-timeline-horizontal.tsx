import {
  Milestone,
  MilestoneDescription,
  MilestoneTimeline,
  MilestoneTitle,
} from "@/components/ui/milestone-timeline"

const quarters = [
  { time: "Q1 2026", title: "Mobile app", text: "iOS and Android", status: "complete" },
  { time: "Q2 2026", title: "Payments", text: "Cards and QR", status: "complete" },
  { time: "Q3 2026", title: "Teams", text: "Roles and invites", status: "current" },
  { time: "Q4 2026", title: "Public API", text: "Keys and webhooks", status: "upcoming" },
] as const

export default function MilestoneTimelineHorizontalDemo() {
  return (
    <MilestoneTimeline aria-label="Roadmap" orientation="horizontal">
      {quarters.map(({ time, title, text, status }) => (
        <Milestone key={time} status={status} progress={0.4} time={time}>
          <MilestoneTitle>{title}</MilestoneTitle>
          <MilestoneDescription>{text}</MilestoneDescription>
        </Milestone>
      ))}
    </MilestoneTimeline>
  )
}
