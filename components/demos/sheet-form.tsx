import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function SheetFormDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Edit customer</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit customer</SheetTitle>
          <SheetDescription>Changes show on new invoices.</SheetDescription>
        </SheetHeader>
        <FieldGroup className="px-5">
          <Field>
            <FieldLabel htmlFor="sheet-company">Company</FieldLabel>
            <Input id="sheet-company" defaultValue="Northwind" />
          </Field>
          <Field>
            <FieldLabel htmlFor="sheet-email">Email</FieldLabel>
            <Input
              id="sheet-email"
              type="email"
              defaultValue="billing@northwind.example"
            />
          </Field>
        </FieldGroup>
        <SheetFooter className="flex-row justify-end">
          <SheetClose asChild>
            <Button variant="ghost">Cancel</Button>
          </SheetClose>
          <SheetClose asChild>
            <Button>Save</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
