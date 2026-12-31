import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const people = [
  { id: "maya", name: "Maya Chen", initials: "MC" },
  { id: "leo", name: "Leo Park", initials: "LP" },
  { id: "sara", name: "Sara Ruiz", initials: "SR" },
]

export default function SelectPeopleDemo() {
  return (
    <Select defaultValue="maya">
      <SelectTrigger className="w-52" aria-label="Assigned to">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {people.map((person) => (
          <SelectItem key={person.id} value={person.id}>
            <Avatar size="xs">
              <AvatarFallback>{person.initials}</AvatarFallback>
            </Avatar>
            {person.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
