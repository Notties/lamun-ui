"use client"

import * as React from "react"
import { FileTextIcon } from "@solar-icons/react/linear"

import { FilterMenu, FilterToggle } from "@/components/ui/filter-menu"

const kinds = ["ใบขอซื้อ", "ใบเบิก", "ใบลา", "ใบแจ้งซ่อม"].map((kind) => ({ value: kind, label: kind }))

export default function FilterMenuThaiDemo() {
  const [kind, setKind] = React.useState(["ใบขอซื้อ", "ใบเบิก", "ใบลา"])
  const [waiting, setWaiting] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterMenu
        label="ประเภท"
        icon={<FileTextIcon />}
        options={kinds}
        value={kind}
        onValueChange={setKind}
        some={(count) => `เลือก ${count}`}
        clearLabel="เลิกกรองประเภท"
      />
      <FilterToggle pressed={waiting} onPressedChange={setWaiting} count={2}>
        รอฉันทำ
      </FilterToggle>
    </div>
  )
}
