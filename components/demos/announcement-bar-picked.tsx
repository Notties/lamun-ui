"use client"

import * as React from "react"

import { AnnouncementBar } from "@/components/arc/announcement-bar/announcement-bar"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const messages = [
  { id: "ship", message: "ส่งฟรีเมื่อครบ 500 บาท", action: { label: "ดูเงื่อนไข" } },
  { id: "point", message: "สมาชิกได้แต้ม 2 เท่าวันศุกร์", action: { label: "สมัครเลย" } },
  { id: "new", message: "สาขาอารีย์เปิดแล้ววันนี้", action: { label: "ดูแผนที่" } },
]

export default function AnnouncementBarPickedDemo() {
  const [index, setIndex] = React.useState(0)

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="w-full">
        <AnnouncementBar
          label="ข่าวจากร้าน"
          dismissible={false}
          interval={5000}
          messages={messages}
          index={index}
          onIndexChange={setIndex}
          onAction={(announcement) => toast(`กดที่ ${announcement.id}`)}
        />
      </div>
      <div className="flex gap-1">
        {messages.map((message, position) => (
          <Button
            key={message.id}
            size="sm"
            variant={index === position ? "secondary" : "ghost"}
            onClick={() => setIndex(position)}
          >
            {position + 1}
          </Button>
        ))}
      </div>
    </div>
  )
}
