"use client"

import { AddCircleIcon, BoxIcon, UploadMinimalisticIcon } from "@solar-icons/react/linear"

import { toast } from "@/components/ui/toast"

const ways = [
  { icon: AddCircleIcon, title: "เพิ่มทีละชิ้น", text: "ถ่ายรูปแล้วใส่ราคา" },
  { icon: UploadMinimalisticIcon, title: "ดึงจาก Excel", text: "ใช้ไฟล์เดิมได้เลย" },
  { icon: BoxIcon, title: "ใช้ชุดตัวอย่าง", text: "ลองขายก่อน ลบทีหลังได้" },
]

export default function EmptyStatesStartsDemo() {
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6 text-center">
      <div className="space-y-1">
        <p className="font-medium">ร้านนี้ยังไม่มีสินค้า</p>
        <p className="text-sm text-muted-foreground">เลือกทางที่ง่ายที่สุดสำหรับคุณ</p>
      </div>
      <div className="grid w-full gap-3 sm:grid-cols-3">
        {ways.map(({ icon: Icon, title, text }) => (
          <button
            key={title}
            type="button"
            onClick={() => toast(title)}
            className="flex flex-col items-center gap-1 rounded-lg bg-card p-5 text-sm ring-1 ring-border transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Icon className="mb-2 size-6 text-primary" />
            <span className="font-medium">{title}</span>
            <span className="text-xs text-muted-foreground">{text}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
