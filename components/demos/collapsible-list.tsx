import { AltArrowDownIcon } from "@solar-icons/react/linear"

import { Card } from "@/components/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const orders = [
  { id: "Order 1042", short: "3 items, arrives Friday", facts: [["Sent with", "Same day van"], ["Paid", "฿13,963 by card"]] },
  { id: "Order 1041", short: "1 item, arrives today", facts: [["Sent with", "Motorbike"], ["Paid", "฿890 by QR"]] },
  { id: "Order 1040", short: "12 items, arrived Tuesday", facts: [["Sent with", "Truck"], ["Paid", "฿48,200 by transfer"]] },
]

export default function CollapsibleListDemo() {
  return (
    <Card className="w-full max-w-sm gap-px p-1.5">
      {orders.map(({ id, short, facts }, index) => (
        <Collapsible key={id} variant="row" defaultOpen={index === 1}>
          <CollapsibleTrigger className="flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left hover:bg-control-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring [&[data-state=open]>svg]:rotate-180">
            <span>
              <span className="block font-medium">{id}</span>
              <span className="text-xs text-muted-foreground">{short}</span>
            </span>
            <AltArrowDownIcon className="size-3.5 shrink-0 text-icon transition-transform duration-(--acc-chevron) ease-(--acc-ease) motion-reduce:transition-none" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <dl className="mx-2.5 mt-1 mb-2.5 grid grid-cols-[6rem_1fr] gap-y-1.5 rounded-md bg-muted px-3.5 py-2.5">
              {facts.map(([name, value]) => (
                <div key={name} className="col-span-2 grid grid-cols-subgrid">
                  <dt className="text-muted-foreground">{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </CollapsibleContent>
        </Collapsible>
      ))}
    </Card>
  )
}
