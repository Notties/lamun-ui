import { Progress } from "@/components/arc/progress/progress"

export default function ProgressValuesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Progress label="Waiting" value={0} showValue />
      <Progress label="Importing contacts" value={120} max={240} showValue />
      <Progress label="Done" value={100} showValue />
    </div>
  )
}
