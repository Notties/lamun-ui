import { StatsBand } from "@/components/arc/blocks/stats-band/stats-band"
import { type Stat } from "@/components/arc/blocks/stats-band/stats-band-data"

const stats: Stat[] = [
  {
    value: 548300,
    prefix: "฿",
    label: "ยอดขายเดือนนี้",
    detail: "จาก 3 สาขา",
    context: "เดือนก่อน ฿507,000",
    visual: { kind: "trend", values: [38, 41, 40, 44, 47, 46, 51, 55] },
  },
  {
    value: 98.4,
    decimals: 1,
    suffix: "%",
    label: "ส่งตรงเวลา",
    detail: "30 วันล่าสุด",
    context: "ช้า 2 วันเพราะน้ำท่วม",
    visual: {
      kind: "uptime",
      days: Array.from({ length: 30 }, (_, day) => (day === 11 || day === 12 ? 82 : 100)),
    },
  },
  {
    value: 14,
    suffix: " นาที",
    label: "เวลาแพ็กเฉลี่ย",
    detail: "ตั้งแต่รับออร์เดอร์",
    context: "เร็วขึ้น 3 นาที",
    visual: {
      kind: "distribution",
      bins: [3, 11, 24, 18, 9, 5, 2, 1],
      max: 40,
      marker: 14,
    },
  },
]

export default function StatsBandThaiDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <StatsBand
        title="ร้านของเราในตัวเลข"
        description="นับถึงวันที่ 14 ตุลาคม 2569"
        locale="th-TH"
        stats={stats}
      />
    </div>
  )
}
