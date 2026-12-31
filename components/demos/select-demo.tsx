import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SelectDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select defaultValue="en">
        <SelectTrigger aria-label="Language" className="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Language</SelectLabel>
            <SelectItem value="en">English (US)</SelectItem>
            <SelectItem value="th">ภาษาไทย</SelectItem>
            <SelectItem value="ja">日本語</SelectItem>
            <SelectItem value="fr">Français</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger size="sm" aria-label="Number format">
          <SelectValue placeholder="Number format" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="default">Default</SelectItem>
          <SelectSeparator />
          <SelectItem value="comma">1,234.56</SelectItem>
          <SelectItem value="dot">1.234,56</SelectItem>
          <SelectItem value="space">1 234,56</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
