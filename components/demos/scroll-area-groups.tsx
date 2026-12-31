import { ScrollArea } from "@/components/ui/scroll-area"

const people = {
  A: ["Anong Suk", "Arthit Chai"],
  B: ["Boonsri Dee", "Bas Visser"],
  K: ["Kanya Wong", "Kim Lee", "Krit Phan"],
  M: ["Maya Chen", "Malee Sri"],
}

export default function ScrollAreaGroupsDemo() {
  return (
    <ScrollArea className="h-56 w-60 rounded-lg bg-card ring-1 ring-border [--fade-under:1.5rem]">
      {Object.entries(people).map(([letter, names]) => (
        <section key={letter}>
          <h3 className="sticky top-0 bg-muted px-4 py-1 text-xs font-medium text-muted-foreground">
            {letter}
          </h3>
          {names.map((name) => (
            <p key={name} className="px-4 py-2 text-sm">
              {name}
            </p>
          ))}
        </section>
      ))}
    </ScrollArea>
  )
}
