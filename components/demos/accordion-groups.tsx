import { Accordion } from "@/components/arc/accordion/accordion"

const groups = [
  {
    name: "การสั่งซื้อ",
    items: [
      { title: "สั่งขั้นต่ำเท่าไหร่", content: "ไม่มีขั้นต่ำ ส่งฟรีเมื่อครบ 500 บาท" },
      { title: "แก้ออร์เดอร์ได้ไหม", content: "ได้ จนกว่าของจะออกจากคลัง" },
    ],
  },
  {
    name: "การคืนของ",
    items: [
      { title: "คืนได้ภายในกี่วัน", content: "14 วันนับจากวันที่ได้รับของ" },
      { title: "ได้เงินคืนเมื่อไหร่", content: "3 ถึง 5 วันทำการ เข้าช่องทางเดิมที่จ่ายมา" },
    ],
  },
]

export default function AccordionGroupsDemo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      {groups.map((group) => (
        <section key={group.name} className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">{group.name}</h4>
          <Accordion defaultOpen={-1} items={group.items} />
        </section>
      ))}
    </div>
  )
}
