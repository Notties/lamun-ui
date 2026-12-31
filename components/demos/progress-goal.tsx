import { Progress } from "@/components/arc/progress/progress"

const goal = 500000
const sold = 372400

export default function ProgressGoalDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 rounded-lg bg-card p-5 ring-1 ring-border">
      <p className="text-sm text-muted-foreground">ยอดขายเดือนตุลาคม</p>
      <p className="text-2xl font-semibold tabular-nums">
        ฿{sold.toLocaleString("en-US")}
      </p>
      <Progress label="ถึงเป้าแล้ว" value={sold} max={goal} showValue />
      <p className="text-xs text-muted-foreground tabular-nums">
        เหลืออีก ฿{(goal - sold).toLocaleString("en-US")} ใน 17 วัน
      </p>
    </div>
  )
}
