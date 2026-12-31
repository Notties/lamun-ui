import { QrCodeIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldOrDemo() {
  return (
    <FieldGroup className="max-w-xs">
      <Button variant="outline">
        <QrCodeIcon data-icon="inline-start" />
        Sign in with a QR code
      </Button>
      <FieldSeparator className="[&>span]:bg-card">or</FieldSeparator>
      <Field>
        <FieldLabel htmlFor="field-or-email">Email</FieldLabel>
        <Input id="field-or-email" type="email" placeholder="name@company.com" />
      </Field>
      <Button>Send me a link</Button>
    </FieldGroup>
  )
}
