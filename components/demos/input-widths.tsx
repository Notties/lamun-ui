import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function InputWidthsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="input-widths-street">Street</FieldLabel>
        <Input id="input-widths-street" defaultValue="99/1 Rama IX Road" />
      </Field>
      <div className="flex gap-3">
        <Field className="w-28">
          <FieldLabel htmlFor="input-widths-postcode">Postcode</FieldLabel>
          <Input
            id="input-widths-postcode"
            inputMode="numeric"
            maxLength={5}
            defaultValue="10310"
          />
        </Field>
        <Field className="w-20">
          <FieldLabel htmlFor="input-widths-floor">Floor</FieldLabel>
          <Input id="input-widths-floor" defaultValue="12" />
        </Field>
      </div>
    </div>
  )
}
