import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const options = [
  { id: "pickup", name: "Pick up", text: "Ready in 2 hours", price: "Free" },
  { id: "standard", name: "Standard", text: "3 to 5 days", price: "฿40" },
  { id: "express", name: "Same day", text: "Order before 12:00", price: "฿120" },
]

export default function RadioGroupPricesDemo() {
  return (
    <RadioGroup
      defaultValue="standard"
      className="max-w-sm gap-0 divide-y rounded-lg bg-card ring-1 ring-border"
      aria-label="Delivery"
    >
      {options.map((option) => (
        <Label key={option.id} className="cursor-pointer gap-3 p-3 font-normal">
          <RadioGroupItem value={option.id} />
          <span className="flex flex-1 flex-col">
            <span className="font-medium">{option.name}</span>
            <span className="text-xs text-muted-foreground">{option.text}</span>
          </span>
          <span className="tabular-nums">{option.price}</span>
        </Label>
      ))}
    </RadioGroup>
  )
}
