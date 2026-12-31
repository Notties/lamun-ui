import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const members = [
  { name: "Maya Chen", role: "Owner" },
  { name: "Leo Park", role: "Editor" },
  { name: "Sara Ruiz", role: "Viewer" },
]

export default function CardListDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Members</CardTitle>
        <CardDescription>3 people have access</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            Invite
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-border text-sm">
          {members.map((member) => (
            <li key={member.name} className="flex justify-between py-2.5 last:pb-0">
              <span>{member.name}</span>
              <span className="text-muted-foreground">{member.role}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
