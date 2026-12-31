import { ApprovalRoute, ApprovalStep, type ApprovalState } from "@/components/ui/approval-route"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const purchases: { id: string; what: string; total: string; way: [name: string, state: ApprovalState][] }[] = [
  { id: "PR-118", what: "Barcode scanners", total: "฿48,000", way: [["Leo", "approved"], ["Sara", "approved"], ["Tom", "current"]] },
  { id: "PR-117", what: "Packing tape", total: "฿1,200", way: [["Leo", "current"]] },
  { id: "PR-116", what: "Office chairs", total: "฿15,600", way: [["Leo", "approved"], ["Sara", "rejected"]] },
]

export default function ApprovalRouteTableDemo() {
  return (
    <Table aria-label="Purchase requests">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Request</TableHead>
          <TableHead>Approvals</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {purchases.map(({ id, what, total, way }) => (
          <TableRow key={id}>
            <TableCell>
              <span className="block">{what}</span>
              <span className="block text-xs text-muted-foreground tabular-nums">{id}</span>
            </TableCell>
            <TableCell>
              <ApprovalRoute>
                {way.map(([name, state]) => (
                  <ApprovalStep key={name} name={name} state={state}>
                    <Avatar size="sm">
                      <AvatarFallback>{name[0]}</AvatarFallback>
                    </Avatar>
                  </ApprovalStep>
                ))}
              </ApprovalRoute>
            </TableCell>
            <TableCell className="text-right tabular-nums">{total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
