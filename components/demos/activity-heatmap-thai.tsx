"use client"

import { DownloadMinimalisticIcon } from "@solar-icons/react/linear"

import { ActivityHeatmap } from "@/components/arc/activity-heatmap/activity-heatmap"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const days = Array.from({ length: 182 }, (_, index) => ({
  date: new Date(Date.UTC(2026, 3, 1 + index)).toISOString().slice(0, 10),
  count: Math.max(0, ((index * 11) % 17) - 5),
}))

export default function ActivityHeatmapThaiDemo() {
  return (
    <div className="w-full">
      <ActivityHeatmap
        days={days}
        label="บิลที่เปิดต่อวัน"
        period="เม.ย. ถึง ก.ย. 2569"
        locale="th-TH"
        weekStartsOn={1}
        unit={{ one: "บิล", other: "บิล" }}
        actions={
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.success("ดาวน์โหลดแล้ว")}
          >
            <DownloadMinimalisticIcon />
            ดาวน์โหลด
          </Button>
        }
      />
    </div>
  )
}
