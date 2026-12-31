import { ExpandableText } from "@/components/arc/expandable-text/expandable-text"

export default function ExpandableTextLabelsDemo() {
  return (
    <div className="w-full max-w-md text-sm">
      <ExpandableText lines={2} moreLabel="อ่านต่อ" lessLabel="ย่อ">
        <p>
          ห้องพักเงียบ เดินไปท่าเรือสองนาที มีครัวเล็กให้ใช้ อาหารเช้ามาส่งแปดโมงตรงทุกวัน เจ้าของดูแลดีมาก
          ตอบแชทเร็ว และช่วยหารถไปสนามบินให้ด้วย รอบ ๆ มีร้านกาแฟกับตลาดเช้าเดินถึงได้ทั้งหมด
          ถ้ามีโอกาสจะกลับมาพักห้องเดิมอีกแน่นอน
        </p>
      </ExpandableText>
    </div>
  )
}
