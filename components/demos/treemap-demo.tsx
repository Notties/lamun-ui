"use client"

import { Treemap } from "@/components/arc/treemap/treemap"

const data = {
  id: "all",
  label: "All regions",
  children: [
    {
      id: "asia",
      label: "Asia",
      children: [
        { id: "th", label: "Thailand", value: 18400, color: 24 },
        { id: "sg", label: "Singapore", value: 7350, color: 19 },
        { id: "vn", label: "Vietnam", value: 3900, color: 31 },
      ],
    },
    {
      id: "eu",
      label: "Europe",
      children: [
        { id: "de", label: "Germany", value: 6120, color: 12 },
        { id: "fr", label: "France", value: 4180, color: 8 },
      ],
    },
  ],
}

export default function TreemapDemo() {
  return (
    <div className="w-full">
      <Treemap
        data={data}
        label="Revenue"
        colorLabel="Growth"
        formatColor={(value) => `+${value}%`}
      />
    </div>
  )
}
