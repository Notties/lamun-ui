import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Milestone, MilestoneTimeline, MilestoneTitle } from "@/components/ui/milestone-timeline"

export default function MilestoneTimelineSmallDemo() {
  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>ลาพักร้อน</CardTitle>
        <CardDescription>20-24 ต.ค. รวม 5 วัน</CardDescription>
        <CardAction>
          <Badge>รออนุมัติ</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <MilestoneTimeline
          size="sm"
          aria-label="สถานะใบลา"
          labels={{ complete: "เสร็จแล้ว", current: "กำลังทำ", upcoming: "ยังไม่ถึง" }}
        >
          <Milestone status="complete">
            <MilestoneTitle>ส่งใบลา</MilestoneTitle>
          </Milestone>
          <Milestone status="current">
            <MilestoneTitle>หัวหน้าดูอยู่</MilestoneTitle>
          </Milestone>
          <Milestone status="upcoming">
            <MilestoneTitle>ฝ่ายบุคคลบันทึก</MilestoneTitle>
          </Milestone>
        </MilestoneTimeline>
      </CardContent>
    </Card>
  )
}
