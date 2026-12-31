import { ExpandingSearch } from "@/components/arc/expanding-search/expanding-search"

const products = [
  "กระดาษใบเสร็จ 80 มม.",
  "กระดาษใบเสร็จ 58 มม.",
  "กระดาษสติกเกอร์",
  "กระดาษความร้อน",
  "เครื่องพิมพ์ใบเสร็จ",
].map((title) => ({ id: title, title }))

export default function ExpandingSearchThaiDemo() {
  return (
    <ExpandingSearch
      label="ค้นหาสินค้า"
      placeholder="เช่น กระดาษ"
      anchor="center"
      expandedWidth={280}
      maxResults={3}
      emptyHint="ลองพิมพ์คำที่สั้นลง"
      items={products}
    />
  )
}
