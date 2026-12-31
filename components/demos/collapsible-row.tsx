import { AltArrowDownIcon } from "@solar-icons/react/linear"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export default function CollapsibleRowDemo() {
  return (
    <Collapsible className="w-full max-w-sm rounded-lg bg-card text-sm ring-1 ring-border">
      <CollapsibleTrigger className="flex w-full items-center justify-between gap-3 rounded-lg p-4 text-left [&[data-state=open]>svg]:rotate-180">
        <span>
          <span className="block font-medium">Order 1042</span>
          <span className="text-muted-foreground">3 items, arrives Friday</span>
        </span>
        <AltArrowDownIcon className="size-3.5 text-icon transition-transform" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <dl className="grid grid-cols-[6rem_1fr] gap-y-2 border-t p-4">
          <dt className="text-muted-foreground">Sent with</dt>
          <dd>Same day van</dd>
          <dt className="text-muted-foreground">Address</dt>
          <dd>99/1 Rama IX Road, Bangkok 10310</dd>
          <dt className="text-muted-foreground">Paid</dt>
          <dd>฿13,963 by card</dd>
        </dl>
      </CollapsibleContent>
    </Collapsible>
  )
}
