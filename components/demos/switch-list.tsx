import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

const settings = [
  {
    id: "mentions",
    label: "Mentions",
    description: "When someone writes your name",
    on: true,
  },
  { id: "comments", label: "Comments", description: "On pages you own", on: true },
  {
    id: "digest",
    label: "Weekly digest",
    description: "Every Monday morning",
    on: false,
  },
]

export default function SwitchListDemo() {
  return (
    <FieldGroup className="max-w-sm">
      {settings.map((setting) => (
        <Field key={setting.id} orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor={`switch-${setting.id}`}>{setting.label}</FieldLabel>
            <FieldDescription>{setting.description}</FieldDescription>
          </FieldContent>
          <Switch id={`switch-${setting.id}`} defaultChecked={setting.on} />
        </Field>
      ))}
    </FieldGroup>
  )
}
