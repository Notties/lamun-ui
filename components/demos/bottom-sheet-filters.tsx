"use client"

import * as React from "react"
import { FilterIcon } from "@solar-icons/react/linear"

import { BottomSheet, BottomSheetClose } from "@/components/arc/bottom-sheet/bottom-sheet"
import { ChipGroup } from "@/components/arc/chip-group/chip-group"
import { Slider } from "@/components/arc/slider/slider"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function BottomSheetFiltersDemo() {
  const [tall, setTall] = React.useState(false)
  const [kinds, setKinds] = React.useState(["drink"])
  const [price, setPrice] = React.useState<[number, number]>([200, 800])

  return (
    <BottomSheet
      trigger={
        <Button variant="outline">
          <FilterIcon data-icon="inline-start" />
          ตัวกรอง
        </Button>
      }
      title="ตัวกรอง"
      description={tall ? "ครบทุกตัวกรอง" : "ลากขึ้นเพื่อดูทั้งหมด"}
      closeLabel="ปิด"
      detents={[0.5, 0.85]}
      onDetentChange={(index) => setTall(index === 1)}
    >
      <div className="flex flex-col gap-7">
        <ChipGroup
          multiple
          label="หมวด"
          value={kinds}
          onValueChange={setKinds}
          options={[
            { value: "drink", label: "เครื่องดื่ม" },
            { value: "food", label: "อาหาร" },
            { value: "sweet", label: "ของหวาน" },
          ]}
        />
        <Slider
          label="ราคา"
          min={0}
          max={1000}
          step={50}
          value={price}
          onValueChange={setPrice}
          format={(value) => `฿${value}`}
          thumbLabels={["ต่ำสุด", "สูงสุด"]}
        />
        <Label className="flex items-center justify-between">
          ส่งฟรี
          <Switch />
        </Label>
        <Label className="flex items-center justify-between">
          มีโปรโมชัน
          <Switch defaultChecked />
        </Label>
        <BottomSheetClose asChild>
          <Button>ดู 24 รายการ</Button>
        </BottomSheetClose>
      </div>
    </BottomSheet>
  )
}
