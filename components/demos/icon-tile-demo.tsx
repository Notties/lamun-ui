import { BillIcon, CartIcon, UndoLeftIcon } from "@solar-icons/react/bold"

import { IconTile } from "@/components/ui/icon-tile"

const kinds = [
  { name: "Order", about: "Sell something from stock", icon: CartIcon, tone: "blue" },
  { name: "Invoice", about: "Ask a customer to pay", icon: BillIcon, tone: "green" },
  { name: "Return", about: "Take something back", icon: UndoLeftIcon, tone: "orange" },
] as const

export default function IconTileDemo() {
  return (
    <ul className="flex w-full max-w-72 flex-col gap-4 rounded-lg bg-card p-5 text-sm ring-1 ring-border">
      {kinds.map((kind) => (
        <li key={kind.name} className="flex items-center gap-3">
          <IconTile tone={kind.tone}>
            <kind.icon />
          </IconTile>
          <div className="min-w-0">
            <p className="font-medium">{kind.name}</p>
            <p className="truncate text-xs text-muted-foreground">{kind.about}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
