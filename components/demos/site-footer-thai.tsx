"use client"

import { ShopIcon } from "@solar-icons/react/linear"

import { SiteFooter } from "@/components/arc/blocks/site-footer/site-footer"
import { toast } from "@/components/ui/toast"

export default function SiteFooterThaiDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <SiteFooter
        year={2569}
        brand={{ name: "ร้านริมน้ำ", mark: <ShopIcon className="size-5" /> }}
        tagline="เครื่องเขียนและของใช้สำนักงาน ส่งทั่วประเทศ"
        columns={[
          {
            title: "สินค้า",
            links: [{ label: "กระดาษ" }, { label: "ปากกา" }, { label: "แฟ้ม" }],
          },
          {
            title: "ช่วยเหลือ",
            links: [
              { label: "ติดตามพัสดุ" },
              { label: "เปลี่ยนและคืน" },
              { label: "ใบกำกับภาษี" },
            ],
          },
          { title: "ร้านของเรา", links: [{ label: "สาขา" }, { label: "ร่วมงานกับเรา" }] },
        ]}
        legal={[{ label: "นโยบายความเป็นส่วนตัว" }, { label: "ข้อตกลง" }]}
        socials={[
          { label: "LINE", external: true },
          { label: "Facebook", external: true },
        ]}
        newsletter={{
          title: "ของเข้าใหม่",
          description: "เดือนละฉบับ เลิกรับเมื่อไรก็ได้",
          placeholder: "อีเมลของคุณ",
        }}
        status={{ label: "ส่งของตามปกติ", tone: "success" }}
        onNavigate={(link) => toast(`ไปที่ ${link.label}`)}
      />
    </div>
  )
}
