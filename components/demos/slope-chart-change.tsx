"use client"

import { SlopeChart } from "@/components/arc/slope-chart/slope-chart"

export default function SlopeChartChangeDemo() {
  return (
    <div className="w-full max-w-lg">
      <SlopeChart
        label="คะแนนร้านแต่ละสาขา"
        startLabel="ปีก่อน"
        endLabel="ปีนี้"
        ranks={false}
        height={220}
        formatValue={(value) => value.toFixed(1)}
        formatChange={(change) =>
          change === 0
            ? "เท่าเดิม"
            : `${change > 0 ? "ดีขึ้น" : "ลดลง"} ${Math.abs(change).toFixed(1)}`
        }
        data={[
          { key: "rama9", label: "พระราม 9", start: 4.1, end: 4.6 },
          { key: "ari", label: "อารีย์", start: 4.4, end: 4.3 },
          { key: "cnx", label: "เชียงใหม่", start: 3.8, end: 4.2 },
        ]}
      />
    </div>
  )
}
