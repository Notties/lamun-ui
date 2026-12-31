"use client"

import { DonutChart } from "@/components/arc/donut-chart/donut-chart"

export default function DonutChartHiddenDemo() {
  return (
    <div className="w-full max-w-md">
      <DonutChart
        label="รายจ่ายเดือนตุลาคม"
        totalLabel="รวม"
        otherLabel="อื่นๆ"
        maxSegments={4}
        groupBelow={0}
        defaultHiddenKeys={["rent"]}
        formatValue={(value) => `฿${value.toLocaleString("en-US")}`}
        data={[
          { key: "goods", label: "ซื้อของเข้าร้าน", value: 96000 },
          { key: "staff", label: "ค่าแรง", value: 64000 },
          { key: "rent", label: "ค่าเช่า", value: 42000 },
          { key: "power", label: "ค่าไฟ", value: 11800 },
          { key: "ship", label: "ค่าส่ง", value: 8600 },
          { key: "bags", label: "ถุงและกล่อง", value: 3900 },
        ]}
      />
    </div>
  )
}
