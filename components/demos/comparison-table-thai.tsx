import { ComparisonTable } from "@/components/arc/blocks/comparison-table/comparison-table"

const columns = [
  { id: "free", name: "ฟรี", caption: "฿0" },
  { id: "shop", name: "ร้านค้า", caption: "฿590 ต่อเดือน", highlight: true },
  { id: "chain", name: "หลายสาขา", caption: "฿1,990 ต่อเดือน" },
]
const sections = [
  {
    id: "sell",
    title: "การขาย",
    rows: [
      {
        id: "bills",
        feature: "จำนวนบิล",
        values: { free: "50 ต่อเดือน", shop: "ไม่จำกัด", chain: "ไม่จำกัด" },
      },
      { id: "qr", feature: "รับพร้อมเพย์", values: { free: true, shop: true, chain: true } },
      {
        id: "tax",
        feature: "ใบกำกับภาษี",
        values: { free: false, shop: true, chain: true },
      },
    ],
  },
  {
    id: "stock",
    title: "สต็อก",
    rows: [
      {
        id: "items",
        feature: "จำนวนสินค้า",
        values: { free: "100", shop: "5,000", chain: "ไม่จำกัด" },
      },
      {
        id: "move",
        feature: "โอนระหว่างสาขา",
        hint: "ตัดสต็อกให้ทั้งสองฝั่ง",
        values: { free: false, shop: false, chain: true },
      },
      {
        id: "alert",
        feature: "เตือนของใกล้หมด",
        values: { free: false, shop: true, chain: true },
      },
    ],
  },
  {
    id: "team",
    title: "ทีมงาน",
    rows: [
      {
        id: "users",
        feature: "พนักงาน",
        values: { free: "1 คน", shop: "10 คน", chain: "ไม่จำกัด" },
      },
      {
        id: "help",
        feature: "โทรหาเราได้",
        values: {
          free: false,
          shop: { value: "partial" as const, note: "เวลาทำการ" },
          chain: true,
        },
      },
    ],
  },
]

export default function ComparisonTableThaiDemo() {
  return (
    <div className="w-full overflow-clip rounded-xl bg-background px-4 ring-1 ring-border">
      <ComparisonTable
        title="เลือกแพ็กเกจ"
        description="เปลี่ยนหรือยกเลิกได้ทุกเดือน"
        columns={columns}
        sections={sections}
        maxHeight={420}
        cta={{ label: "เริ่มใช้แพ็กเกจร้านค้า" }}
      />
    </div>
  )
}
