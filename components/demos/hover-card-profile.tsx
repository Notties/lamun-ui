import { HoverCard, HoverCardProfile } from "@/components/arc/hover-card/hover-card"
import { Button } from "@/components/ui/button"

export default function HoverCardProfileDemo() {
  return (
    <p className="max-w-sm text-sm">
      Approved by{" "}
      <HoverCard
        closeDelay={300}
        openDelay={200}
        content={
          <HoverCardProfile
            name="Leo Park"
            role="Store manager"
            bio="Runs the Rama 9 branch and the night shift."
            avatar={
              <span className="flex size-full items-center justify-center bg-tag-orange text-tag-orange-foreground">
                LP
              </span>
            }
            stats={[
              { label: "Orders", value: "1,284" },
              { label: "Team", value: 8 },
            ]}
            meta="Usually replies in 10 minutes"
          />
        }
      >
        <Button variant="link" className="h-auto p-0">
          Leo Park
        </Button>
      </HoverCard>{" "}
      on 14 October.
    </p>
  )
}
