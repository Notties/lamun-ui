import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LabelRequiredDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="label-required-phone">
        Phone
        <span aria-hidden="true" className="-ml-1 text-destructive">
          *
        </span>
      </Label>
      <Input id="label-required-phone" type="tel" required defaultValue="081 234 5678" />
    </div>
  )
}
