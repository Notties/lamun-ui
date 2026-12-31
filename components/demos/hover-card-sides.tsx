import { HoverCard } from "@/components/arc/hover-card/hover-card"
import { Button } from "@/components/ui/button"

export default function HoverCardSidesDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <HoverCard
          key={side}
          side={side}
          align="center"
          openDelay={150}
          content={
            <div className="flex max-w-52 flex-col gap-1 p-1 text-sm">
              <p className="font-medium">Order 1042</p>
              <p className="text-muted-foreground">3 items, arrives Friday</p>
            </div>
          }
        >
          <Button variant="outline" className="capitalize">
            {side}
          </Button>
        </HoverCard>
      ))}
    </div>
  )
}
