import { Sparkline } from "@/components/arc/sparkline/sparkline"

export default function SparklineTonesDemo() {
  return (
    <div className="grid w-full max-w-md gap-6 sm:grid-cols-2">
      <Sparkline
        label="Revenue"
        data={[8, 11, 10, 14, 17, 21]}
        value="฿21K"
        change="+24%"
      />
      <Sparkline
        label="Errors"
        tone="danger"
        data={[2, 3, 3, 6, 5, 9]}
        value="9"
        change="+4"
      />
      <Sparkline
        label="Wait time"
        tone="warning"
        data={[12, 14, 13, 15, 14, 16]}
        value="16 min"
      />
      <Sparkline
        label="Sessions"
        area={false}
        interactive={false}
        data={[30, 28, 34, 33, 38, 36]}
        value="36"
      />
    </div>
  )
}
