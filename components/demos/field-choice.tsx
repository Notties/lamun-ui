import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function FieldChoiceDemo() {
  return (
    <RadioGroup defaultValue="team" className="max-w-sm">
      <FieldLabel htmlFor="field-choice-team">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Team</FieldTitle>
            <FieldDescription>Everyone in the workspace</FieldDescription>
          </FieldContent>
          <RadioGroupItem value="team" id="field-choice-team" />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="field-choice-private">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Private</FieldTitle>
            <FieldDescription>Only people you invite</FieldDescription>
          </FieldContent>
          <RadioGroupItem value="private" id="field-choice-private" />
        </Field>
      </FieldLabel>
    </RadioGroup>
  )
}
