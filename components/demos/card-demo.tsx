import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Invite members</CardTitle>
        <CardDescription>
          Members can edit pages and invite guests.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Field>
          <FieldLabel htmlFor="card-invite">Email</FieldLabel>
          <Input id="card-invite" placeholder="name@company.com" />
        </Field>
      </CardContent>
      <CardFooter className="justify-end border-t">
        <Button variant="ghost">Cancel</Button>
        <Button>Send invite</Button>
      </CardFooter>
    </Card>
  )
}
