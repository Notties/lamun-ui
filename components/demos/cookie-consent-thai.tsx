import { CookieConsent } from "@/components/arc/cookie-consent/cookie-consent"

export default function CookieConsentThaiDemo() {
  return (
    <div className="relative h-96 w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <CookieConsent
        strategy="absolute"
        reopenSide="left"
        policy={{ label: "นโยบายคุกกี้", href: "#cookie-consent" }}
        labels={{
          message: "เราใช้คุกกี้เพื่อให้เว็บทำงานและดูว่าหน้าไหนคนใช้บ่อย",
          customize: "ตั้งค่า",
          acceptAll: "ยอมรับทั้งหมด",
          rejectAll: "ไม่ยอมรับ",
          save: "บันทึก",
          preferencesTitle: "ตั้งค่าคุกกี้",
          preferencesDescription: "เปิดเฉพาะที่คุณโอเค",
          reopen: "ตั้งค่าคุกกี้",
          alwaysOn: "เปิดตลอด",
          close: "ปิด",
        }}
        categories={[
          {
            id: "needed",
            label: "จำเป็น",
            description: "เข้าสู่ระบบและตะกร้า",
            required: true,
          },
          { id: "stats", label: "สถิติ", description: "นับคนเข้าเว็บ" },
        ]}
      />
    </div>
  )
}
