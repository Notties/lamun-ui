import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaDemo() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="textarea-feedback">Feedback</FieldLabel>
      <Textarea
        id="textarea-feedback"
        placeholder="Tell us what you think…"
      />
      <FieldDescription>We read every message.</FieldDescription>
    </Field>
  )
}
