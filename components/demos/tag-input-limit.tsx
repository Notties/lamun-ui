"use client"

import * as React from "react"

import { TagInput } from "@/components/arc/tag-input/tag-input"

export default function TagInputLimitDemo() {
  const [tags, setTags] = React.useState(["ลดราคา", "มาใหม่"])

  return (
    <div className="w-full max-w-sm">
      <TagInput
        label="ป้ายสินค้า"
        placeholder={tags.length < 3 ? "เพิ่มป้าย" : ""}
        value={tags}
        onValueChange={(next) => setTags(next.slice(0, 3))}
        description={
          tags.length < 3
            ? `เพิ่มได้อีก ${3 - tags.length} ป้าย`
            : "ครบ 3 ป้ายแล้ว ลบออกก่อนถึงจะเพิ่มได้"
        }
      />
    </div>
  )
}
