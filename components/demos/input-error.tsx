import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function InputErrorDemo() {
  return (
    <Field data-invalid className="max-w-xs">
      <FieldLabel htmlFor="input-error-tax">Tax ID</FieldLabel>
      <Input id="input-error-tax" defaultValue="01055" aria-invalid />
      <FieldError>A tax ID has 13 digits. This one has 5.</FieldError>
    </Field>
  )
}
