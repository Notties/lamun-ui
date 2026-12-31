import { ButtonGroup } from "@/components/arc/button-group/button-group"

const items = [
  { id: "day", label: "Day" },
  { id: "week", label: "Week" },
  { id: "month", label: "Month" },
]

export default function ButtonGroupVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ButtonGroup label="Solid" variant="solid" items={items} />
      <ButtonGroup label="Small" size="sm" items={items} />
      <ButtonGroup label="Disabled" disabled items={items} />
    </div>
  )
}
