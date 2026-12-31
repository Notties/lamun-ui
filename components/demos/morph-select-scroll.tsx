import { MorphSelect } from "@/components/arc/morph-select/morph-select"

const hours = Array.from(
  { length: 13 },
  (_, index) => `${String(index + 8).padStart(2, "0")}:00`
)

export default function MorphSelectScrollDemo() {
  return (
    <div className="w-full max-w-xs">
      <MorphSelect
        label="Open from"
        searchable={false}
        maxListHeight={180}
        defaultValue="09:00"
        items={hours.map((hour) => ({ value: hour, label: hour }))}
      />
    </div>
  )
}
