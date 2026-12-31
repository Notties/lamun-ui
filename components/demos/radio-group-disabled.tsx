import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupDisabledDemo() {
  return (
    <div className="flex flex-wrap gap-12">
      <RadioGroup defaultValue="pickup" className="w-auto">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="pickup" id="radio-pickup" />
          <Label htmlFor="radio-pickup">Pick up</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="courier" id="radio-courier" disabled />
          <Label htmlFor="radio-courier">Courier</Label>
        </div>
      </RadioGroup>
      <RadioGroup defaultValue="card" disabled className="w-auto">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="card" id="radio-card" />
          <Label htmlFor="radio-card">Card</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="transfer" id="radio-transfer" />
          <Label htmlFor="radio-transfer">Bank transfer</Label>
        </div>
      </RadioGroup>
    </div>
  )
}
