import { ExpandableCard } from "@/components/arc/expandable-card/expandable-card"

const bills = [
  {
    id: "บิล 1042",
    when: "วันนี้ 14:20",
    total: "฿1,284",
    items: ["กระดาษ A4 8 รีม", "ปากกาเจล 4 ด้าม"],
  },
  { id: "บิล 1041", when: "วันนี้ 11:05", total: "฿356", items: ["แฟ้มห่วง 4 แฟ้ม"] },
  { id: "บิล 1040", when: "เมื่อวาน 17:48", total: "฿90", items: ["เทปใส 5 ม้วน"] },
]

export default function ExpandableCardStackDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-3">
      {bills.map((bill) => (
        <ExpandableCard
          key={bill.id}
          title={bill.id}
          description={`${bill.when} ${bill.total}`}
          width={320}
          expandedWidth={360}
        >
          <ul className="space-y-1 text-sm">
            {bill.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </ExpandableCard>
      ))}
    </div>
  )
}
