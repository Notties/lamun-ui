import { Milestone, MilestoneTimeline, MilestoneTitle } from "@/components/ui/milestone-timeline"

const years = [
  ["2562", "เปิดร้านแรกที่ลาดพร้าว"],
  ["2563", "เริ่มขายออนไลน์"],
  ["2564", "ลูกค้าครบ 1,000 คน"],
  ["2565", "มีโกดังของตัวเอง"],
  ["2567", "เปิดสาขาเชียงใหม่"],
  ["2568", "ทีมครบ 50 คน"],
  ["2569", "เปิดตัวแอป"],
]

export default function MilestoneTimelineYearsDemo() {
  return (
    <MilestoneTimeline aria-label="เรื่องของเรา" orientation="horizontal" align="alternate">
      {years.map(([year, title]) => (
        <Milestone key={year} time={year}>
          <MilestoneTitle>{title}</MilestoneTitle>
        </Milestone>
      ))}
    </MilestoneTimeline>
  )
}
