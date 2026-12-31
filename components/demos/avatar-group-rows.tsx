import { AvatarGroup } from "@/components/arc/avatar-group/avatar-group"

const projects = [
  {
    name: "Rama 9 opening",
    due: "Due 28 Oct",
    people: ["Maya Chen", "Leo Park", "Sara Ruiz"],
  },
  { name: "Stock count", due: "Due 31 Oct", people: ["สมชาย ใจดี", "Ines Ma"] },
  {
    name: "New price list",
    due: "Due 4 Nov",
    people: ["Tom Hale", "Maya Chen", "Leo Park", "Sara Ruiz", "Ines Ma", "สมชาย ใจดี"],
  },
]

export default function AvatarGroupRowsDemo() {
  return (
    <ul className="w-full max-w-md divide-y divide-border">
      {projects.map((project) => (
        <li key={project.name} className="flex items-center justify-between gap-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{project.name}</p>
            <p className="text-xs text-muted-foreground">{project.due}</p>
          </div>
          <AvatarGroup
            size="sm"
            max={3}
            label={`Working on ${project.name}`}
            members={project.people.map((name) => ({ name }))}
          />
        </li>
      ))}
    </ul>
  )
}
