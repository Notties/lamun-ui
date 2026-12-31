import { ApprovalRoute, ApprovalStep, type ApprovalState } from "@/components/ui/approval-route"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const labels = {
  sent: "ส่งโดย",
  approved: "อนุมัติแล้วโดย",
  current: "อยู่ที่",
  upcoming: "แล้วไปที่",
}
const way: [name: string, state: ApprovalState][] = [
  ["กวิน", "sent"],
  ["วราลี", "approved"],
  ["สิริน", "current"],
  ["ธนา", "upcoming"],
]

export default function ApprovalRouteThaiDemo() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>ขอซื้อเครื่องสแกนบาร์โค้ด</CardTitle>
        <CardDescription>อยู่ที่สิริน ขั้นที่ 2 จาก 3</CardDescription>
        <CardAction>
          <ApprovalRoute labels={labels} aria-label="ใบนี้ผ่านใครบ้าง">
            {way.map(([name, state]) => (
              <ApprovalStep key={name} name={name} state={state}>
                <Avatar size="sm">
                  <AvatarFallback>{name[0]}</AvatarFallback>
                </Avatar>
              </ApprovalStep>
            ))}
          </ApprovalRoute>
        </CardAction>
      </CardHeader>
    </Card>
  )
}
