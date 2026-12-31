"use client"

import { Streamgraph } from "@/components/arc/streamgraph/streamgraph"

const series = [
  { key: "cash", label: "เงินสด" },
  { key: "qr", label: "พร้อมเพย์" },
  { key: "card", label: "บัตร" },
  { key: "credit", label: "ขายเชื่อ" },
]
const data = Array.from({ length: 18 }, (_, week) => ({
  key: `w${week}`,
  label: `สัปดาห์ที่ ${week + 1}`,
  axisLabel: week % 6 === 0 ? `ส. ${week + 1}` : undefined,
  values: {
    cash: 90 - week * 3,
    qr: 30 + week * 6,
    card: 28 + ((week * 7) % 15),
    credit: 18 + ((week * 5) % 9),
  },
}))

export default function StreamgraphMiddleDemo() {
  return (
    <div className="w-full">
      <Streamgraph
        label="ลูกค้าจ่ายด้วยอะไร"
        offset="silhouette"
        height={220}
        data={data}
        series={series}
        categoryLabel="สัปดาห์"
        defaultHiddenSeries={["credit"]}
        formatValue={(value) => `฿${value}K`}
      />
    </div>
  )
}
