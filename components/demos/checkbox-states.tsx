import { Checkbox } from "@/components/ui/checkbox"

export default function CheckboxStatesDemo() {
  return (
    <div className="flex items-center gap-5">
      <Checkbox aria-label="Off" />
      <Checkbox aria-label="On" defaultChecked />
      <Checkbox aria-label="Mixed" checked="indeterminate" />
      <Checkbox aria-label="Invalid" aria-invalid />
      <Checkbox aria-label="Disabled" disabled />
      <Checkbox aria-label="Disabled and on" disabled defaultChecked />
    </div>
  )
}
