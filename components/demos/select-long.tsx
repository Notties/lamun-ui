import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const provinces = [
  "Bangkok",
  "Chiang Mai",
  "Chiang Rai",
  "Chonburi",
  "Kanchanaburi",
  "Khon Kaen",
  "Krabi",
  "Lampang",
  "Loei",
  "Nakhon Ratchasima",
  "Nan",
  "Nonthaburi",
  "Phuket",
  "Rayong",
  "Songkhla",
  "Surat Thani",
  "Trat",
  "Udon Thani",
]

export default function SelectLongDemo() {
  return (
    <Select>
      <SelectTrigger aria-label="Province" className="w-56">
        <SelectValue placeholder="Province" />
      </SelectTrigger>
      <SelectContent className="max-h-64">
        {provinces.map((province) => (
          <SelectItem key={province} value={province}>
            {province}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
