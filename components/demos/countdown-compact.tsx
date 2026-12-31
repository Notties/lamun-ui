import { Countdown } from "@/components/arc/countdown/countdown"

export default function CountdownCompactDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Countdown
        variant="compact"
        label="Sale ends in"
        target="2027-12-31T17:00:00Z"
        units={["days", "hours", "minutes"]}
      />
      <Countdown
        label="Launch"
        target="2026-01-01T00:00:00Z"
        completeLabel="We’re live"
      />
    </div>
  )
}
