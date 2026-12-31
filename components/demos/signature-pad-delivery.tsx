"use client"

import * as React from "react"

import { SignaturePad } from "@/components/arc/signature-pad/signature-pad"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function SignaturePadDeliveryDemo() {
  const [signed, setSigned] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-start justify-between gap-4 text-sm">
        <div>
          <p className="font-medium">ใบส่งของ DO-2210</p>
          <p className="text-muted-foreground">กระดาษ A4 40 รีม ปากกาเจล 12 กล่อง</p>
        </div>
        <Badge variant={signed ? "success" : "warning"}>
          {signed ? "เซ็นแล้ว" : "รอเซ็นรับ"}
        </Badge>
      </div>
      <SignaturePad
        signer="ผู้รับสินค้า"
        hint="เซ็นชื่อที่นี่"
        label="ลายเซ็นผู้รับสินค้า"
        fileName="DO-2210"
        onChange={(strokes) => setSigned(strokes.length > 0)}
      />
      <Button disabled={!signed} onClick={() => toast.success("ปิดใบส่งของแล้ว")}>
        ยืนยันว่าได้รับของครบ
      </Button>
    </div>
  )
}
