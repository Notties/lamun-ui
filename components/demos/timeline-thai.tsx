import { BoxIcon, CheckCircleIcon, PenIcon } from "@solar-icons/react/linear"

import { Timeline } from "@/components/arc/timeline/timeline"

export default function TimelineThaiDemo() {
  return (
    <div className="w-full max-w-md">
      <Timeline
        label="ประวัติใบสั่งซื้อ PO-2210"
        locale="th-TH"
        timeZone="Asia/Bangkok"
        headingLevel={4}
        now={Date.UTC(2026, 9, 14, 8)}
        events={[
          {
            id: "p4",
            at: "2026-10-14T02:30:00Z",
            actor: "คุณนก",
            title: "รับของครบแล้ว",
            tone: "success",
            icon: <CheckCircleIcon />,
          },
          {
            id: "p3",
            at: "2026-10-13T09:05:00Z",
            title: "ร้านส่งของออก",
            meta: "Kerry TH2210",
            icon: <BoxIcon />,
          },
          {
            id: "p2",
            at: "2026-10-13T03:40:00Z",
            actor: "คุณสมชาย",
            title: "อนุมัติใบสั่งซื้อ",
            icon: <PenIcon />,
            detail: "วงเงินไม่เกิน 20,000 บาท",
          },
          {
            id: "p1",
            at: "2026-10-12T07:15:00Z",
            actor: "คุณนก",
            title: "ขอซื้อกระดาษ 40 รีม",
            meta: "฿5,000",
          },
        ]}
      />
    </div>
  )
}
