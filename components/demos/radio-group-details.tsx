import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const roles = [
  { id: "viewer", name: "Viewer", text: "Reads reports. Can't change anything." },
  { id: "editor", name: "Editor", text: "Adds and changes products and prices." },
  { id: "owner", name: "Owner", text: "Everything, billing and people included." },
]

export default function RadioGroupDetailsDemo() {
  return (
    <RadioGroup defaultValue="editor" className="max-w-sm gap-4" aria-label="Role">
      {roles.map((role) => (
        <Field key={role.id} orientation="horizontal">
          <RadioGroupItem value={role.id} id={`radio-details-${role.id}`} />
          <FieldContent>
            <FieldLabel htmlFor={`radio-details-${role.id}`}>{role.name}</FieldLabel>
            <FieldDescription>{role.text}</FieldDescription>
          </FieldContent>
        </Field>
      ))}
    </RadioGroup>
  )
}
