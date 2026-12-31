import { CtaSection } from "@/components/arc/blocks/cta-section/cta-section"

export default function CtaSectionSingleDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <CtaSection
        variant="banner"
        title="พร้อมเริ่มหรือยัง"
        description="ทดลองใช้ฟรี 14 วัน"
        primaryAction={{ label: "เริ่มใช้งาน" }}
        secondaryAction={null}
        note="ยกเลิกได้ทุกเมื่อ"
      />
    </div>
  )
}
