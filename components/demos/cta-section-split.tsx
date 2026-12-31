import { CtaSection } from "@/components/arc/blocks/cta-section/cta-section"
import { Progress } from "@/components/arc/progress/progress"

export default function CtaSectionSplitDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <CtaSection
        variant="split"
        title="ย้ายร้านขึ้นระบบในวันเดียว"
        description="ทีมเราช่วยย้ายสินค้าและยอดยกมาให้ ไม่คิดเงินเพิ่ม"
        points={["ใช้ไฟล์ Excel เดิมได้", "สอนพนักงานถึงร้าน", "ยกเลิกได้ทุกเมื่อ"]}
        primaryAction={{ label: "นัดวันย้าย", confirmedLabel: "นัดแล้ว" }}
        secondaryAction={null}
        note="ฟรี 30 วันแรก"
        visual={
          <div className="flex w-full flex-col gap-3 rounded-lg bg-card p-5 ring-1 ring-border">
            <p className="text-sm font-medium">ย้ายข้อมูลร้านริมน้ำ</p>
            <Progress label="สินค้า 1,240 รายการ" value={100} showValue />
            <Progress label="ลูกค้า 860 ราย" value={72} showValue />
            <Progress label="ยอดยกมา" value={18} showValue />
          </div>
        }
      />
    </div>
  )
}
