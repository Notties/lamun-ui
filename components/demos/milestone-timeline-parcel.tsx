import { BoxIcon, HomeSmileIcon, ShopIcon, TruckIcon } from "@solar-icons/react/linear"

import {
  Milestone,
  MilestoneDescription,
  MilestoneTimeline,
  MilestoneTitle,
} from "@/components/ui/milestone-timeline"

const labels = {
  complete: "เสร็จแล้ว",
  current: "กำลังทำ",
  upcoming: "ยังไม่ถึง",
  error: "ไม่สำเร็จ",
}

export default function MilestoneTimelineParcelDemo() {
  return (
    <MilestoneTimeline aria-label="ติดตามพัสดุ TH2210" labels={labels} className="max-w-sm">
      <Milestone
        status="complete"
        icon={<ShopIcon />}
        time="12 ต.ค. 14:15"
        dateTime="2026-10-12T14:15+07:00"
      >
        <MilestoneTitle>ร้านรับออร์เดอร์แล้ว</MilestoneTitle>
      </Milestone>
      <Milestone
        status="complete"
        icon={<BoxIcon />}
        time="13 ต.ค. 09:05"
        dateTime="2026-10-13T09:05+07:00"
      >
        <MilestoneTitle>แพ็กเสร็จ ส่งให้ขนส่งแล้ว</MilestoneTitle>
        <MilestoneDescription>2 กล่อง 3.4 กก.</MilestoneDescription>
      </Milestone>
      <Milestone
        status="current"
        progress={0.7}
        icon={<TruckIcon />}
        time="14 ต.ค. 10:20"
        dateTime="2026-10-14T10:20+07:00"
      >
        <MilestoneTitle>กำลังไปส่ง</MilestoneTitle>
        <MilestoneDescription>คนส่งอยู่ห่างไปราว 3 กม.</MilestoneDescription>
      </Milestone>
      <Milestone status="upcoming" icon={<HomeSmileIcon />} time="คาดว่าถึงก่อน 12:00">
        <MilestoneTitle>ถึงบ้านคุณ</MilestoneTitle>
      </Milestone>
    </MilestoneTimeline>
  )
}
