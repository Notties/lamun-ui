import { FaqSection } from "@/components/arc/blocks/faq-section/faq-section"

export default function FaqSectionThaiDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <FaqSection
        title="คำถามที่ถามบ่อย"
        description="ไม่เจอคำตอบ ทักหาเราได้เลย"
        defaultValue={["ship"]}
        contact={null}
        items={[
          {
            id: "ship",
            question: "ส่งของกี่วันถึง",
            answer: "กรุงเทพ 1 ถึง 2 วัน ต่างจังหวัด 2 ถึง 4 วัน สั่งก่อนบ่ายสองส่งวันเดียวกัน",
          },
          {
            id: "tax",
            question: "ขอใบกำกับภาษีได้ไหม",
            answer: "ได้ กรอกเลขผู้เสียภาษีตอนสั่งซื้อ แล้วดาวน์โหลดได้ทันทีที่จ่ายเงิน",
          },
          {
            id: "back",
            question: "เปลี่ยนหรือคืนสินค้าได้ไหม",
            answer: "ภายใน 14 วัน ของต้องยังไม่ใช้และมีบิล",
          },
        ]}
      />
    </div>
  )
}
