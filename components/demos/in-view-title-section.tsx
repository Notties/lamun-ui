import { InViewTitle } from "@/components/arc/in-view-title/in-view-title"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function InViewTitleSectionDemo() {
  return (
    <div className="flex max-w-md flex-col items-center gap-3 text-center">
      <Badge variant="secondary">ใหม่</Badge>
      <InViewTitle
        as="h3"
        variant="line"
        text="ปิดบัญชีสิ้นเดือน เสร็จในวันเดียว"
        lines={["ปิดบัญชีสิ้นเดือน", "เสร็จในวันเดียว"]}
      />
      <p className="text-sm text-muted-foreground">
        บิล ใบเสร็จ และยอดธนาคารมาอยู่ที่เดียวกัน ตรวจแล้วส่งให้บัญชีได้เลย
      </p>
      <Button className="mt-2">ลองใช้ฟรี 30 วัน</Button>
    </div>
  )
}
