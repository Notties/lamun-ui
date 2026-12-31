import { Countdown } from "@/components/arc/countdown/countdown"

export default function CountdownDemo() {
  return (
    <Countdown
      target="2027-12-31T17:00:00Z"
      timeZone="Asia/Bangkok"
      label="New Year in Bangkok"
    />
  )
}
