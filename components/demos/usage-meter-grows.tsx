"use client"

import * as React from "react"

import { UsageMeter } from "@/components/arc/usage-meter/usage-meter"
import { Button } from "@/components/ui/button"

export default function UsageMeterGrowsDemo() {
  const [photos, setPhotos] = React.useState(5.5)

  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <UsageMeter
        label="พื้นที่เก็บไฟล์"
        unit="GB"
        limit={10}
        warnAt={0.8}
        freeLabel="ว่าง"
        overLabel="เกินมา"
        segments={[
          { id: "docs", label: "เอกสาร", value: 1.8 },
          { id: "photos", label: "รูปสินค้า", value: photos },
        ]}
      />
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setPhotos((value) => Math.min(12, value + 1.5))}
        >
          เพิ่มรูป 1.5 GB
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setPhotos(5.5)}>
          เริ่มใหม่
        </Button>
      </div>
    </div>
  )
}
