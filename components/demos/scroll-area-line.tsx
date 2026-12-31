import { ScrollArea } from "@/components/ui/scroll-area"

const lines = [
  { item: "Coffee beans, 1 kg", left: 24 },
  { item: "Paper cups, 8 oz", left: 1200 },
  { item: "Oat milk, 1 L", left: 36 },
  { item: "Brown sugar, 500 g", left: 18 },
  { item: "Cup lids, 8 oz", left: 950 },
  { item: "Cocoa powder, 1 kg", left: 7 },
  { item: "Napkins, 100 a pack", left: 60 },
  { item: "Vanilla syrup, 750 ml", left: 11 },
  { item: "Cleaning tablets", left: 40 },
]

export default function ScrollAreaLineDemo() {
  return (
    <div className="flex h-72 w-full max-w-xs flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <h3 className="flex h-13 shrink-0 items-center px-4 text-base font-medium">In stock</h3>
      <ScrollArea variant="line" className="min-h-0 flex-1">
        <ul className="px-4 py-1.5">
          {lines.map(({ item, left }) => (
            <li key={item} className="flex justify-between gap-4 py-2 text-sm">
              {item}
              <span className="text-muted-foreground tabular-nums">{left.toLocaleString("en")}</span>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  )
}
