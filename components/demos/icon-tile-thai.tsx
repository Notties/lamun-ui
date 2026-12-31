"use client"

import { AddIcon } from "@solar-icons/react/linear"
import { BillIcon, CartIcon, UndoLeftIcon, WalletMoneyIcon } from "@solar-icons/react/bold"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { IconTile } from "@/components/ui/icon-tile"

const kinds = [
  { name: "ใบสั่งซื้อ", about: "สั่งของจากผู้ขาย", icon: CartIcon, tone: "blue" },
  { name: "ใบแจ้งหนี้", about: "ให้ลูกค้าโอนเงินมา", icon: BillIcon, tone: "green" },
  { name: "ใบคืนของ", about: "ลูกค้าส่งของกลับมา", icon: UndoLeftIcon, tone: "orange" },
] as const

export default function IconTileThaiDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>
          <AddIcon data-icon="inline-start" />
          สร้างเอกสาร
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        {kinds.map((kind) => (
          <DropdownMenuItem key={kind.name} className="gap-3 py-2">
            <IconTile tone={kind.tone}>
              <kind.icon />
            </IconTile>
            <span className="min-w-0">
              <span className="block leading-5 font-medium">{kind.name}</span>
              <span className="block truncate text-xs leading-[18px] text-muted-foreground">{kind.about}</span>
            </span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled className="gap-3 py-2">
          <IconTile tone="purple">
            <WalletMoneyIcon />
          </IconTile>
          <span className="min-w-0">
            <span className="block leading-5 font-medium">ใบเบิกเงิน</span>
            <span className="block truncate text-xs leading-[18px] text-muted-foreground">เบิกได้วันที่ 1 ของเดือน</span>
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
