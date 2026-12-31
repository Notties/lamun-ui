import { StatusDot } from "@/components/arc/status-dot/status-dot"

export default function StatusDotColorsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <StatusDot status="bts" label="สายสุขุมวิท" color="oklch(0.72 0.17 140)" />
      <StatusDot status="mrt" label="สายสีน้ำเงิน" color="oklch(0.5 0.16 262)" />
      <StatusDot
        status="arl"
        label="แอร์พอร์ตลิงก์"
        color="oklch(0.55 0.2 20)"
        shape="diamond"
      />
    </div>
  )
}
