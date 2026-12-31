import { BillIcon } from "@solar-icons/react/linear"

import { IconTile } from "@/components/ui/icon-tile"

const sizes = [
  { size: "sm", use: "In a field or a dense list" },
  { size: "default", use: "In a menu, beside two lines" },
  { size: "lg", use: "In a dialog's header" },
] as const

export default function IconTileSizesDemo() {
  return (
    <ul className="flex flex-col gap-4 rounded-lg bg-card p-5 text-sm ring-1 ring-border">
      {sizes.map(({ size, use }) => (
        <li key={size} className="flex items-center gap-3">
          {/* As wide as the largest, so the words line up. */}
          <span className="flex w-10 justify-center">
            <IconTile tone="green" size={size}>
              <BillIcon />
            </IconTile>
          </span>
          <span className="w-14 font-medium">{size}</span>
          <span className="text-muted-foreground">{use}</span>
        </li>
      ))}
    </ul>
  )
}
