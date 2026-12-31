import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function SwitchDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-8">
      <div className="flex items-center gap-6">
        <Switch aria-label="Off" />
        <Switch defaultChecked aria-label="On" />
        <Switch disabled aria-label="Disabled" />
        <Switch size="sm" defaultChecked aria-label="Small" />
      </div>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="switch-monday">Start week on Monday</FieldLabel>
          <FieldDescription>Changes how calendars are laid out.</FieldDescription>
        </FieldContent>
        <Switch id="switch-monday" />
      </Field>
    </div>
  )
}
