import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

export default function FieldSettingsDemo() {
  return (
    <FieldSet className="w-full max-w-xl">
      <FieldLegend>Appearance</FieldLegend>
      <FieldGroup>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="settings-theme">Theme</FieldLabel>
            <FieldDescription>Choose a theme for this device</FieldDescription>
          </FieldContent>
          <Select defaultValue="light">
            <SelectTrigger id="settings-theme">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
              <SelectItem value="system">Use system setting</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="settings-enter">
              Use Enter to add a new line
            </FieldLabel>
            <FieldDescription>
              Applies to chat, comments and other input fields. Press Ctrl +
              Enter to send.
            </FieldDescription>
          </FieldContent>
          <Switch id="settings-enter" />
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="settings-banner">
              Always indicate that a page is live
            </FieldLabel>
            <FieldDescription>
              A banner appears at the top of pages that are published to the
              web.
            </FieldDescription>
          </FieldContent>
          <Switch id="settings-banner" defaultChecked />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
