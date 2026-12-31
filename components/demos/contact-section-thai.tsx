"use client"

import { ContactSection } from "@/components/arc/blocks/contact-section/contact-section"
import { toast } from "@/components/ui/toast"

export default function ContactSectionThaiDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <ContactSection
        title="คุยกับเรา"
        description="ปกติตอบภายใน 2 ชั่วโมงในวันทำการ"
        topics={["สั่งของ", "การจัดส่ง", "ใบกำกับภาษี", "อื่นๆ"]}
        onSubmit={async ({ topic }) => {
          await new Promise((resolve) => setTimeout(resolve, 900))
          toast.success(`ส่งเรื่อง${topic}แล้ว`)
        }}
      />
    </div>
  )
}
