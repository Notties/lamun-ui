import { Combobox } from "@/components/arc/combobox/combobox"

const provinces = [
  ["กรุงเทพมหานคร", "Bangkok"],
  ["กระบี่", "Krabi"],
  ["กาญจนบุรี", "Kanchanaburi"],
  ["ขอนแก่น", "Khon Kaen"],
  ["จันทบุรี", "Chanthaburi"],
  ["ชลบุรี", "Chon Buri"],
  ["เชียงราย", "Chiang Rai"],
  ["เชียงใหม่", "Chiang Mai"],
  ["นครราชสีมา", "Nakhon Ratchasima"],
  ["นนทบุรี", "Nonthaburi"],
  ["ปทุมธานี", "Pathum Thani"],
  ["พระนครศรีอยุธยา", "Ayutthaya"],
  ["พิษณุโลก", "Phitsanulok"],
  ["ภูเก็ต", "Phuket"],
  ["ระยอง", "Rayong"],
  ["สงขลา", "Songkhla"],
  ["สมุทรปราการ", "Samut Prakan"],
  ["สุราษฎร์ธานี", "Surat Thani"],
  ["อุดรธานี", "Udon Thani"],
  ["อุบลราชธานี", "Ubon Ratchathani"],
]

export default function ComboboxLongDemo() {
  return (
    <div className="w-full max-w-xs">
      <Combobox
        label="จังหวัด"
        placeholder="พิมพ์ชื่อจังหวัด"
        emptyMessage="ไม่พบจังหวัดนี้"
        options={provinces.map(([label, english]) => ({
          value: english,
          label,
          keywords: [english],
        }))}
      />
    </div>
  )
}
