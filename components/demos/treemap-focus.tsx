"use client"

import * as React from "react"

import { Treemap } from "@/components/arc/treemap/treemap"
import { Button } from "@/components/ui/button"

const data = {
  id: "all",
  label: "ทุกหมวด",
  children: [
    {
      id: "write",
      label: "เครื่องเขียน",
      children: [
        { id: "pen", label: "ปากกา", value: 42 },
        { id: "pencil", label: "ดินสอ", value: 18 },
        { id: "marker", label: "เมจิก", value: 12 },
      ],
    },
    {
      id: "paper",
      label: "กระดาษ",
      children: [
        { id: "a4", label: "A4", value: 88 },
        { id: "a3", label: "A3", value: 14 },
        { id: "note", label: "สมุด", value: 26 },
      ],
    },
    {
      id: "office",
      label: "ของใช้",
      children: [
        { id: "tape", label: "เทป", value: 16 },
        { id: "file", label: "แฟ้ม", value: 31 },
      ],
    },
  ],
}

export default function TreemapFocusDemo() {
  const [focus, setFocus] = React.useState("paper")

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <div className="flex flex-wrap gap-1">
        {data.children.map((group) => (
          <Button
            key={group.id}
            size="sm"
            variant={focus === group.id ? "secondary" : "ghost"}
            onClick={() => setFocus(group.id)}
          >
            {group.label}
          </Button>
        ))}
        <Button
          size="sm"
          variant="ghost"
          disabled={focus === "all"}
          onClick={() => setFocus("all")}
        >
          ดูทั้งหมด
        </Button>
      </div>
      <div className="w-full">
        <Treemap
          label="ยอดขายตามหมวด"
          height={280}
          data={data}
          focus={focus}
          onFocusChange={setFocus}
          formatValue={(value) => `฿${value}K`}
        />
      </div>
    </div>
  )
}
