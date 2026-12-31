import { ChatRoundDotsIcon, PhoneIcon, ShopIcon } from "@solar-icons/react/linear"

import { ContactSection } from "@/components/arc/blocks/contact-section/contact-section"
import { Button } from "@/components/ui/button"

const channels = [
  {
    value: "line",
    label: "LINE",
    meta: "ตอบใน 5 นาที",
    icon: <ChatRoundDotsIcon />,
    detail: (
      <div className="space-y-3">
        <p className="text-lg font-medium">@harbourshop</p>
        <p className="text-sm text-muted-foreground">
          ทุกวัน 9:00 ถึง 20:00 ส่งรูปสินค้าที่อยากได้มาได้เลย
        </p>
        <Button>เปิด LINE</Button>
      </div>
    ),
  },
  {
    value: "phone",
    label: "โทรศัพท์",
    meta: "เวลาทำการ",
    icon: <PhoneIcon />,
    detail: (
      <div className="space-y-3">
        <p className="text-lg font-medium tabular-nums">02 123 4567</p>
        <p className="text-sm text-muted-foreground">จันทร์ถึงเสาร์ 9:00 ถึง 18:00</p>
      </div>
    ),
  },
  {
    value: "shop",
    label: "ที่ร้าน",
    meta: "พระราม 9",
    icon: <ShopIcon />,
    detail: (
      <div className="space-y-3">
        <p className="text-lg font-medium">88/12 ถนนพระราม 9</p>
        <p className="text-sm text-muted-foreground">มีที่จอดรถด้านหลัง 6 คัน</p>
      </div>
    ),
  },
]

export default function ContactSectionChannelsDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <ContactSection
        variant="channels"
        title="ติดต่อเรา"
        description="เลือกทางที่สะดวกที่สุด"
        channels={channels}
        defaultChannel="phone"
      />
    </div>
  )
}
