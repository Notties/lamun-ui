import { ApprovalRoute, ApprovalStep, type ApprovalState } from "@/components/ui/approval-route"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const requests: { title: string; way: [name: string, state: ApprovalState][] }[] = [
  { title: "New laptop", way: [["Maya", "sent"], ["Leo", "approved"], ["Sara", "current"], ["Tom", "upcoming"]] },
  { title: "Trip to Chiang Mai", way: [["Maya", "sent"], ["Leo", "asked"], ["Sara", "upcoming"]] },
  { title: "Trade show booth", way: [["Ines", "sent"], ["Leo", "approved"], ["Sara", "returned"], ["Tom", "upcoming"]] },
  { title: "Second monitor", way: [["Tom", "sent"], ["Leo", "approved"], ["Sara", "approved"]] },
]

export default function ApprovalRouteDemo() {
  return (
    <ul className="w-full max-w-md divide-y">
      {requests.map(({ title, way }) => (
        <li key={title} className="flex min-h-13 items-center justify-between gap-4 text-sm">
          {title}
          <ApprovalRoute aria-label={`Who approves ${title}`}>
            {way.map(([name, state]) => (
              <ApprovalStep key={name} name={name} state={state}>
                <Avatar size="sm">
                  <AvatarFallback>{name[0]}</AvatarFallback>
                </Avatar>
              </ApprovalStep>
            ))}
          </ApprovalRoute>
        </li>
      ))}
    </ul>
  )
}
