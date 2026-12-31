import { BoxIcon } from "@solar-icons/react/linear"

import { HoverCard } from "@/components/arc/hover-card/hover-card"

export default function HoverCardProductDemo() {
  return (
    <p className="max-w-sm text-center text-sm leading-7">
      ลูกค้าสั่ง{" "}
      <HoverCard
        side="top"
        align="center"
        openDelay={200}
        content={
          <div className="flex w-56 items-center gap-3 p-1">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-tag-blue text-tag-blue-foreground">
              <BoxIcon className="size-5" />
            </span>
            <div className="text-sm">
              <p className="font-medium">กระดาษ A4 80 แกรม</p>
              <p className="text-muted-foreground">฿125 เหลือ 42 รีม</p>
            </div>
          </div>
        }
      >
        <button
          type="button"
          className="font-medium underline decoration-muted-foreground decoration-dotted underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          กระดาษ A4
        </button>
      </HoverCard>{" "}
      12 รีม ส่งพรุ่งนี้เช้า
    </p>
  )
}
