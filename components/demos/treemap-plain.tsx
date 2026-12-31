"use client"

import { Treemap } from "@/components/arc/treemap/treemap"

export default function TreemapPlainDemo() {
  return (
    <div className="w-full">
      <Treemap
        label="Storage"
        height={240}
        formatValue={(value) => `${value} GB`}
        data={{
          id: "storage",
          label: "Storage",
          children: [
            { id: "video", label: "Video", value: 48 },
            { id: "photos", label: "Photos", value: 27 },
            { id: "docs", label: "Documents", value: 9 },
            { id: "other", label: "Other", value: 5 },
          ],
        }}
      />
    </div>
  )
}
