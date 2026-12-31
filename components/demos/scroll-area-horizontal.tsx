import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

export default function ScrollAreaHorizontalDemo() {
  return (
    <ScrollArea className="w-full max-w-md rounded-lg bg-card ring-1 ring-border">
      <div className="flex w-max gap-3 p-4">
        {["Lisbon", "Oslo", "Kyoto", "Chiang Mai", "Porto", "Seoul"].map((city) => (
          <div
            key={city}
            className="flex h-24 w-32 items-end rounded-md bg-muted p-3 text-sm font-medium"
          >
            {city}
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
