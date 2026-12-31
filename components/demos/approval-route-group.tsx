import { ApprovalRoute, ApprovalStep } from "@/components/ui/approval-route"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const face = (name: string) => (
  <Avatar key={name} size="sm">
    <AvatarFallback>{name[0]}</AvatarFallback>
  </Avatar>
)

export default function ApprovalRouteGroupDemo() {
  return (
    <ApprovalRoute aria-label="Who approves the refund">
      <ApprovalStep state="sent" name="Maya">
        {face("Maya")}
      </ApprovalStep>
      <ApprovalStep state="current" name="Leo or Sara">
        {["Leo", "Sara"].map(face)}
      </ApprovalStep>
      <ApprovalStep state="upcoming" name="Tom">
        {face("Tom")}
      </ApprovalStep>
    </ApprovalRoute>
  )
}
