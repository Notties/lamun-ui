import {
  Milestone,
  MilestoneDescription,
  MilestoneTimeline,
  MilestoneTitle,
} from "@/components/ui/milestone-timeline"

export default function MilestoneTimelineSplitDemo() {
  return (
    <MilestoneTimeline
      aria-label="กำหนดการอบรมพนักงานใหม่"
      align="split"
      className="max-w-md [--milestone-time:--spacing(14)]"
    >
      <Milestone time="09:00" dateTime="09:00">
        <MilestoneTitle>ลงทะเบียน</MilestoneTitle>
        <MilestoneDescription>รับป้ายชื่อที่ชั้น 2</MilestoneDescription>
      </Milestone>
      <Milestone time="09:30" dateTime="09:30">
        <MilestoneTitle>แนะนำทีม</MilestoneTitle>
        <MilestoneDescription>คุณนกและคุณสมชาย ห้องประชุมใหญ่</MilestoneDescription>
      </Milestone>
      <Milestone time="12:00" dateTime="12:00">
        <MilestoneTitle>พักกลางวัน</MilestoneTitle>
      </Milestone>
      <Milestone time="13:00" dateTime="13:00">
        <MilestoneTitle>ลองใช้ระบบจริง</MilestoneTitle>
        <MilestoneDescription>อย่าลืมเอาโน้ตบุ๊กมาด้วย</MilestoneDescription>
      </Milestone>
    </MilestoneTimeline>
  )
}
