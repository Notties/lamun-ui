import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"

export default function CheckboxDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Field orientation="horizontal">
        <Checkbox id="checkbox-icons" defaultChecked />
        <FieldLabel htmlFor="checkbox-icons" className="font-normal">
          Show page icons
        </FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-digest" />
        <FieldContent>
          <FieldLabel htmlFor="checkbox-digest">Email digests</FieldLabel>
          <FieldDescription>
            A daily summary of updates in pages you follow.
          </FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="checkbox-disabled" disabled />
        <FieldLabel htmlFor="checkbox-disabled" className="font-normal">
          Disabled
        </FieldLabel>
      </Field>
    </div>
  )
}
