import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldResponsiveDemo() {
  return (
    <FieldGroup className="max-w-lg">
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-responsive-name">Shop name</FieldLabel>
          <FieldDescription>On receipts and in the app.</FieldDescription>
        </FieldContent>
        <Input
          id="field-responsive-name"
          className="@md/field-group:max-w-52"
          defaultValue="Rama 9 branch"
        />
      </Field>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-responsive-footer">Receipt footer</FieldLabel>
          <FieldDescription>One line, up to 40 letters.</FieldDescription>
        </FieldContent>
        <Input
          id="field-responsive-footer"
          className="@md/field-group:max-w-52"
          maxLength={40}
          defaultValue="Thank you, see you again"
        />
      </Field>
    </FieldGroup>
  )
}
