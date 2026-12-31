"use client"

import * as React from "react"

import { ReorderableList } from "@/components/arc/reorderable-list/reorderable-list"

export default function ReorderableListDemo() {
  const [items, setItems] = React.useState([
    { id: "a", title: "Ship pricing page", detail: "Due Friday" },
    { id: "b", title: "Fix login redirect" },
    { id: "c", title: "Write changelog" },
    { id: "d", title: "ตรวจสต็อกคลังกลาง" },
  ])

  return (
    <div className="w-full max-w-sm">
      <ReorderableList items={items} onReorder={setItems} label="Priorities" />
    </div>
  )
}
