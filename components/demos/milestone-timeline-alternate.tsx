import { Buildings2Icon, RocketIcon, ShopIcon, UsersGroupRoundedIcon } from "@solar-icons/react/linear"

import {
  Milestone,
  MilestoneDescription,
  MilestoneTimeline,
  MilestoneTitle,
} from "@/components/ui/milestone-timeline"

export default function MilestoneTimelineAlternateDemo() {
  return (
    <MilestoneTimeline aria-label="Our story" align="alternate">
      <Milestone icon={<ShopIcon />} time="2019" dateTime="2019">
        <MilestoneTitle>One small shop</MilestoneTitle>
        <MilestoneDescription>Three people and a printer.</MilestoneDescription>
      </Milestone>
      <Milestone icon={<UsersGroupRoundedIcon />} time="2021" dateTime="2021">
        <MilestoneTitle>First 1,000 customers</MilestoneTitle>
        <MilestoneDescription>Most of them came from word of mouth.</MilestoneDescription>
      </Milestone>
      <Milestone icon={<Buildings2Icon />} time="2024" dateTime="2024">
        <MilestoneTitle>A second office</MilestoneTitle>
        <MilestoneDescription>Chiang Mai, with a team of 14.</MilestoneDescription>
      </Milestone>
      <Milestone icon={<RocketIcon />} time="2026" dateTime="2026">
        <MilestoneTitle>The app goes live</MilestoneTitle>
        <MilestoneDescription>Everything from the shop, on a phone.</MilestoneDescription>
      </Milestone>
    </MilestoneTimeline>
  )
}
