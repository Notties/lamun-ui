import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function InputFieldDemo() {
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="input-field-name">Name</FieldLabel>
      <Input id="input-field-name" placeholder="Acme" />
      <FieldDescription>
        Use your company or organization name. Keep it short.
      </FieldDescription>
    </Field>
  )
}
