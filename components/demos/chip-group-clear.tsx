"use client"

import * as React from "react"

import { ChipGroup } from "@/components/arc/chip-group/chip-group"
import { Button } from "@/components/ui/button"

export default function ChipGroupClearDemo() {
  const [days, setDays] = React.useState(["sat", "sun"])

  return (
    <div className="flex flex-col items-center gap-3">
      <ChipGroup
        label="วันที่เปิดร้าน"
        value={days}
        onValueChange={setDays}
        options={[
          { value: "mon", label: "จ." },
          { value: "tue", label: "อ." },
          { value: "wed", label: "พ." },
          { value: "thu", label: "พฤ." },
          { value: "fri", label: "ศ." },
          { value: "sat", label: "ส." },
          { value: "sun", label: "อา." },
        ]}
      />
      <Button
        size="sm"
        variant="ghost"
        disabled={days.length === 0}
        onClick={() => setDays([])}
      >
        {days.length > 0 ? `ล้าง ${days.length} วัน` : "ยังไม่ได้เลือก"}
      </Button>
    </div>
  )
}
