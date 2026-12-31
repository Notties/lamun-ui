import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupRowDemo() {
  return (
    <RadioGroup defaultValue="week" className="flex w-auto flex-wrap gap-6">
      {["Day", "Week", "Month"].map((unit) => (
        <div key={unit} className="flex items-center gap-2">
          <RadioGroupItem value={unit.toLowerCase()} id={`radio-row-${unit}`} />
          <Label htmlFor={`radio-row-${unit}`} className="font-normal">
            {unit}
          </Label>
        </div>
      ))}
    </RadioGroup>
  )
}
