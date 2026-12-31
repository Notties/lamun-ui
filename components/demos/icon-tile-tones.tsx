import {
  BoxIcon,
  CartIcon,
  ChartSquareIcon,
  CheckReadIcon,
  DangerTriangleIcon,
  GiftIcon,
  MapPointIcon,
  SettingsIcon,
  UserIcon,
} from "@solar-icons/react/linear"

import { IconTile } from "@/components/ui/icon-tile"

const tones = [
  { tone: "gray", icon: SettingsIcon },
  { tone: "brown", icon: BoxIcon },
  { tone: "orange", icon: GiftIcon },
  { tone: "yellow", icon: MapPointIcon },
  { tone: "green", icon: CheckReadIcon },
  { tone: "blue", icon: CartIcon },
  { tone: "purple", icon: ChartSquareIcon },
  { tone: "pink", icon: UserIcon },
  { tone: "red", icon: DangerTriangleIcon },
] as const

export default function IconTileTonesDemo() {
  return (
    <ul className="grid grid-cols-3 gap-x-8 gap-y-5 rounded-lg bg-card p-6 ring-1 ring-border sm:grid-cols-9 sm:gap-x-5">
      {tones.map(({ tone, icon: Icon }) => (
        <li key={tone} className="flex flex-col items-center gap-2 text-xs text-muted-foreground">
          <IconTile tone={tone}>
            <Icon />
          </IconTile>
          {tone}
        </li>
      ))}
    </ul>
  )
}
