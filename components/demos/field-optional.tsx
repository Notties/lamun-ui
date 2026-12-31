import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldOptionalDemo() {
  return (
    <FieldGroup className="max-w-xs">
      <Field>
        <FieldLabel htmlFor="field-optional-name">Full name</FieldLabel>
        <Input id="field-optional-name" required defaultValue="Maya Chen" />
      </Field>
      <Field>
        <FieldLabel htmlFor="field-optional-nickname">
          Nickname<span className="font-normal text-muted-foreground">Optional</span>
        </FieldLabel>
        <Input id="field-optional-nickname" />
        <FieldDescription>Shown to your team instead of the full name.</FieldDescription>
      </Field>
    </FieldGroup>
  )
}
