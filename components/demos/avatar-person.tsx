import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const people = [
  {
    name: "Maya Chen",
    email: "maya@acme.example",
    initials: "MC",
    color: "bg-tag-purple text-tag-purple-foreground",
  },
  {
    name: "สมชาย ใจดี",
    email: "somchai@acme.example",
    initials: "สช",
    color: "bg-tag-green text-tag-green-foreground",
  },
]

export default function AvatarPersonDemo() {
  return (
    <ul className="flex flex-col gap-4">
      {people.map((person) => (
        <li key={person.email} className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className={person.color}>{person.initials}</AvatarFallback>
          </Avatar>
          <div className="text-sm">
            <p className="font-medium">{person.name}</p>
            <p className="text-muted-foreground">{person.email}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
