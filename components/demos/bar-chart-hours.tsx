import { BarChart } from "@/components/arc/bar-chart/bar-chart"

const hours = Array.from({ length: 24 }, (_, hour) => ({
  key: `h${hour}`,
  label: `${String(hour).padStart(2, "0")}:00`,
  axisLabel: hour % 6 === 0 ? `${String(hour).padStart(2, "0")}` : undefined,
  value:
    hour < 8 || hour > 21
      ? hour % 3
      : Math.round(18 + 22 * Math.sin((hour - 7) / 2.4) ** 2),
}))

export default function BarChartHoursDemo() {
  return (
    <div className="w-full">
      <BarChart
        data={hours}
        label="ลูกค้าเข้าร้าน"
        period="14 ต.ค. 2569"
        unit="คน"
        categoryLabel="ชั่วโมง"
        averageLabel="เฉลี่ยต่อชั่วโมง"
        valueLabel="ทั้งวัน"
        height={160}
      />
    </div>
  )
}
