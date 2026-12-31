import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const levels = [
  { value: "full", label: "Full access", description: "Edit, comment and share." },
  { value: "edit", label: "Can edit", description: "Edit and comment." },
  { value: "view", label: "Can view", description: "Read only." },
]

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="edit" className="max-w-xs gap-4">
      {levels.map((level) => (
        <Field key={level.value} orientation="horizontal">
          <RadioGroupItem value={level.value} id={`radio-${level.value}`} />
          <FieldContent>
            <FieldLabel htmlFor={`radio-${level.value}`}>{level.label}</FieldLabel>
            <FieldDescription>{level.description}</FieldDescription>
          </FieldContent>
        </Field>
      ))}
    </RadioGroup>
  )
}
