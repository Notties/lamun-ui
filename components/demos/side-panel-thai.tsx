"use client"

import * as React from "react"

import { ApprovalSign } from "@/components/ui/approval-route"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Milestone, MilestoneTimeline, MilestoneTitle } from "@/components/ui/milestone-timeline"
import {
  SidePanel,
  SidePanelContent,
  SidePanelFooter,
  SidePanelHeader,
  SidePanelProvider,
  SidePanelSection,
  SidePanelTitle,
  SidePanelTrigger,
} from "@/components/ui/side-panel"

const facts = [
  ["คนลา", "ปริญ ใจเย็น"],
  ["ประเภท", "ลาพักร้อน"],
  ["วันที่", "12–14 ม.ค."],
  ["ใช้วันลา", "3 วัน เหลืออีก 5 วัน"],
  ["ฝากงานไว้กับ", "ปวีร์"],
]

const away = [
  { name: "กวิน", when: "12 ม.ค. วันเดียว" },
  { name: "พีท", when: "13–16 ม.ค." },
]

export default function SidePanelThaiDemo() {
  const [approved, setApproved] = React.useState(false)

  return (
    <div className="flex h-[460px] w-full overflow-hidden rounded-lg bg-background text-sm ring-1 ring-border">
      <SidePanelProvider
        defaultWidth={280}
        minWidth={240}
        maxWidth={320}
        pageMinWidth={250}
        keyboardShortcut={false}
      >
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b pr-4 pl-5">
            <p className="truncate text-lead font-medium">ใบลาของปริญ</p>
            <SidePanelTrigger aria-label="เส้นทางและคนที่ลา" />
          </div>
          <dl className="flex flex-col divide-y px-5 py-2">
            {facts.map(([name, value]) => (
              <div key={name} className="flex justify-between gap-4 py-2.5 leading-5">
                <dt className="shrink-0 text-muted-foreground">{name}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <SidePanel label="เส้นทางและคนที่ลา" closeLabel="ปิด" resizeLabel="ปรับความกว้างแถบขวา">
          <SidePanelHeader>
            <SidePanelTitle>ก่อนอนุมัติ</SidePanelTitle>
          </SidePanelHeader>
          <SidePanelContent>
            <SidePanelSection title="คนที่ลาช่วงเดียวกัน" note={away.length} foldable>
              <ul className="flex flex-col gap-2.5">
                {away.map(({ name, when }) => (
                  <li key={name} className="flex items-center gap-2.5">
                    <Avatar size="sm">
                      <AvatarFallback>{name[0]}</AvatarFallback>
                    </Avatar>
                    <span className="flex-1">{name}</span>
                    <span className="text-muted-foreground">{when}</span>
                  </li>
                ))}
              </ul>
            </SidePanelSection>
            <SidePanelSection title="เส้นทางอนุมัติ" note={`ขั้นที่ ${approved ? 2 : 1} จาก 2`} foldable>
              <MilestoneTimeline aria-label="เส้นทางอนุมัติ">
                <Milestone
                  status={approved ? "complete" : "current"}
                  time={approved ? "ตอนนี้" : "รอตั้งแต่ 09:20"}
                  icon={
                    <Avatar>
                      <AvatarFallback>ว</AvatarFallback>
                      <ApprovalSign state={approved ? "approved" : "current"} />
                    </Avatar>
                  }
                >
                  <MilestoneTitle>{approved ? "คุณอนุมัติแล้ว" : "รอคุณ"}</MilestoneTitle>
                </Milestone>
                <Milestone
                  status={approved ? "current" : "upcoming"}
                  icon={
                    <Avatar className={approved ? undefined : "opacity-45"}>
                      <AvatarFallback>ส</AvatarFallback>
                    </Avatar>
                  }
                >
                  <MilestoneTitle>{approved ? "รอฝ่ายบุคคล" : "ต่อไปฝ่ายบุคคล"}</MilestoneTitle>
                </Milestone>
              </MilestoneTimeline>
            </SidePanelSection>
          </SidePanelContent>
          <SidePanelFooter>
            <Button className="flex-1" disabled={approved} onClick={() => setApproved(true)}>
              {approved ? "อนุมัติแล้ว" : "อนุมัติ"}
            </Button>
          </SidePanelFooter>
        </SidePanel>
      </SidePanelProvider>
    </div>
  )
}
