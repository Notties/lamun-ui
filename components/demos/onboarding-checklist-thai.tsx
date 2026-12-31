"use client"

import { OnboardingChecklist } from "@/components/arc/onboarding-checklist/onboarding-checklist"

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 1200))

export default function OnboardingChecklistThaiDemo() {
  return (
    <div className="w-full max-w-md">
      <OnboardingChecklist
        title="เริ่มใช้งานร้านของคุณ"
        doneTitle="พร้อมขายแล้ว"
        steps={[
          {
            id: "import",
            title: "ดึงรายการสินค้าจาก Excel",
            description: "ใช้ไฟล์เดิมที่มีอยู่ได้เลย",
            actionLabel: "ดึงข้อมูล",
            onAction: wait,
          },
          {
            id: "pay",
            title: "เปิดรับพร้อมเพย์",
            description: "เงินเข้าบัญชีทันที",
            actionLabel: "เปิดใช้",
            onAction: wait,
          },
          { id: "staff", title: "เพิ่มพนักงาน", actionLabel: "เพิ่ม", onAction: wait },
        ]}
      />
    </div>
  )
}
