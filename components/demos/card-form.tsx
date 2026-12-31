import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function CardFormDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Shop details</CardTitle>
        <CardDescription>On receipts and tax invoices.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="card-form-name">Shop name</FieldLabel>
            <Input id="card-form-name" defaultValue="Rama 9 branch" />
          </Field>
          <Field>
            <FieldLabel htmlFor="card-form-phone">Phone</FieldLabel>
            <Input id="card-form-phone" type="tel" defaultValue="02 123 4567" />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter className="justify-end border-t">
        <Button variant="ghost">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  )
}
