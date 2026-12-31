"use client"

import * as React from "react"
import { cn } from "cn"

import {
  ResizablePanel,
  ResizablePanels,
} from "@/components/arc/resizable-panels/resizable-panels"

const mails = [
  {
    from: "คุณนก",
    title: "ใบเสนอราคากระดาษ",
    text: "รบกวนขอราคากระดาษ A4 จำนวน 40 รีม พร้อมค่าส่งไปลาดพร้าวค่ะ",
  },
  {
    from: "Leo Park",
    title: "Stock count on Friday",
    text: "We start at 8. Please close the back shelf the evening before.",
  },
  {
    from: "ธนาคาร",
    title: "แจ้งเงินเข้า",
    text: "เงินเข้าบัญชี 12,840.00 บาท เมื่อ 14 ต.ค. 09:12",
  },
]

export default function ResizablePanelsInboxDemo() {
  const [open, setOpen] = React.useState(0)

  return (
    <div className="h-72 w-full">
      <ResizablePanels label="กล่องข้อความ">
        <ResizablePanel
          id="inbox-list"
          label="รายการ"
          defaultSize={42}
          minSize={150}
          collapsible
        >
          <ul className="p-2">
            {mails.map((mail, index) => (
              <li key={mail.title}>
                <button
                  type="button"
                  onClick={() => setOpen(index)}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-left text-sm transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                    open === index && "bg-muted"
                  )}
                >
                  <span className="block truncate font-medium">{mail.from}</span>
                  <span className="block truncate text-muted-foreground">
                    {mail.title}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </ResizablePanel>
        <ResizablePanel id="inbox-mail" label="ข้อความ" defaultSize={58} minSize={160}>
          <div className="space-y-2 p-5 text-sm">
            <p className="font-medium">{mails[open].title}</p>
            <p className="text-muted-foreground">{mails[open].text}</p>
          </div>
        </ResizablePanel>
      </ResizablePanels>
    </div>
  )
}
